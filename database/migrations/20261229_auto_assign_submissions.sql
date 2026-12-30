-- EKA: automatically route newly submitted service requests to an active,
-- service-mapped admin/staff account with the lowest open workload.
-- If no eligible staff member is configured for the service, the request
-- remains unassigned and can be assigned manually from the admin panel.

CREATE OR REPLACE FUNCTION public.eka_auto_assign_submission()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_department text;
  v_admin_id bigint;
BEGIN
  v_department := COALESCE(
    NULLIF(NEW.department_key, ''),
    CASE NEW.service_key
      WHEN 'water-complaint' THEN 'water'
      WHEN 'water-application' THEN 'water'
      ELSE NEW.service_key
    END
  );

  -- A request may carry a service key without a matching department.
  -- Keep routing available without violating the department foreign key.
  IF NOT EXISTS (SELECT 1 FROM public.service_departments d WHERE d.department_key = v_department) THEN
    v_department := NULL;
  END IF;

  SELECT s.admin_user_id
    INTO v_admin_id
  FROM public.service_staff_assignments s
  JOIN public.admin_users a
    ON a.id = s.admin_user_id
   AND a.is_active = true
  WHERE s.is_active = true
    AND (s.service_key = NEW.service_key OR (v_department IS NOT NULL AND s.department_key = v_department))
  GROUP BY s.admin_user_id
  ORDER BY (
    SELECT COUNT(*)
    FROM public.submission_assignments sa
    JOIN public.user_submissions us ON us.id = sa.submission_id
    WHERE sa.assigned_admin_user_id = s.admin_user_id
      AND us.status IN ('received', 'reviewing', 'in_progress')
  ) ASC, s.admin_user_id ASC
  LIMIT 1;

  IF v_admin_id IS NOT NULL THEN
    INSERT INTO public.submission_assignments
      (submission_id, assigned_admin_user_id, department_key, assigned_at, updated_at)
    VALUES (NEW.id, v_admin_id, v_department, now(), now())
    ON CONFLICT (submission_id) DO NOTHING;

    INSERT INTO public.submission_events
      (submission_id, event_type, note)
    VALUES
      (NEW.id, 'staff_auto_assigned',
       'Automatically assigned to active service specialist');
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS eka_auto_assign_submission_after_insert
  ON public.user_submissions;

CREATE TRIGGER eka_auto_assign_submission_after_insert
AFTER INSERT ON public.user_submissions
FOR EACH ROW
EXECUTE FUNCTION public.eka_auto_assign_submission();
