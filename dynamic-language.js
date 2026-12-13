(()=> {
"use strict";
const getLang=()=>{try{return localStorage.getItem("ekaSiteLanguage")==="en"?"en":"am"}catch(_){return "am"}};
const M={
"ዜናና ማስታወቂያ":"News & Announcements",
"ዜናና ማስታወቂያዎች":"News & Announcements",
"አዲስ ዜናና ማስታወቂያ ሲኖር እዚህ ይታያል።":"New announcements and news will appear here.",
"ዝርዝሩን ይክፈቱ ↗":"Open details ↗",
"ዝርዝሩን ይመልከቱ ↗":"View details ↗",
"← ወደ መነሻ ተመለስ":"← Back to Home",
"የእነዋሪ ከተማ አስተዳደር":"Enewari City Administration",
"ዜና":"News",
"ገና የታተመ ዜና ወይም ማስታወቂያ የለም።":"There are no published news posts or announcements yet.",
"ይፋዊ ገጽ":"Official page",
"ላይክ":"Like",
"ወደድኩት":"Liked",
"አስተያየት":"Comment",
"አስተያየቶች":"Comments",
"ጎብኚ":"Visitor",
"አስተያየት ያስቀምጡ።":"Add a comment.",
"አስተያየት ይጻፉ...":"Write a comment...",
"ላክ":"Send",
"ፎቶ":"Photo",
"ተግባር፣ ሀላፊነትና አገልግሎቶችን ይመልከቱ":"View duties, responsibilities and services",
"የእነዋሪ ከተማ 16 ተቋማት የተግባርና የአገልግሎት መመሪያ":"Guide to the duties and services of Enewari City's 16 institutions",
"ይህ መመሪያ በተቋማቱ ተልዕኮ፣ በየዘርፉ የሚከናወኑ ተግባራትና ለነዋሪዎች የሚያገለግሉ ዋና ዋና ጉዳዮችን በቀላሉ ያቀርባል። ተቋሙን ይፈልጉ እና ዝርዝሩን ይክፈቱ።":"This guide summarizes each institution's mission, responsibilities and key services for residents. Search for an institution and open its details.",
"ተቋም ወይም አገልግሎት ፈልግ":"Search institutions or services",
"ለምሳሌ፦ የግንባታ ፈቃድ፣ የግብር ክሊራንስ፣ ውሃ...":"For example: construction permit, tax clearance, water...",
"በዘርፍ ምረጥ":"Filter by category",
"ሁሉም ዘርፎች":"All categories",
"ተቋማት":"institutions",
"ተቋማት ተገኝተዋል":"institutions found",
"ለነዋሪዎች የሚያገለግሉ ዋና ጉዳዮች":"Key services for residents",
"የአገልግሎት ሂደት":"Service process",
"ተቋሙንና የሚፈልጉትን ጉዳይ ይለዩ፤ ከተቋሙ የሚፈለጉ ማስረጃዎችን፣ ክፍያዎችንና የአገልግሎት ጊዜን በቅድሚያ ያረጋግጡ፤ ማመልከቻ ሲያቀርቡ የተቀባይነት/መከታተያ ቁጥር ካገኙ ያስቀምጡ፤ የተሰጠውን ምላሽ ይከታተሉ።":"Identify the institution and service you need. Confirm required documents, fees and processing times directly with the institution. Keep your receipt or tracking number and follow up on the response.",
"የዜጎች ቻርተር እና የነዋሪዎች መብት":"Citizen Charter and Residents' Rights",
"ነዋሪዎች ግልጽ መረጃ፣ እኩልና አድልዎ የሌለበት አገልግሎት፣ በአክብሮት መስተናገድ፣ የግል መረጃ ጥበቃና ቅሬታ የማቅረብ እድል መጠየቅ ይችላሉ። ይህ አጠቃላይ መመሪያ ነው፤ የተቋሙ ይፋዊ ቻርተር እና ተፈፃሚ ሕግ የበላይ ናቸው።":"Residents may expect clear information, equal and non-discriminatory service, respectful treatment, protection of personal information and an opportunity to submit complaints. This is general guidance; the institution's official charter and applicable law take precedence.",
"ይህን መመሪያ ስለማሻሻል":"Updating this guide",
"የእያንዳንዱ ተቋም ኦፊሴላዊ ስም፣ አድራሻ፣ ስልክ፣ የሥራ ሰዓት፣ የአገልግሎት ክፍያ፣ የሚፈለጉ ሰነዶችና የማጠናቀቂያ ጊዜ ከተቋሙ ማረጋገጫ በኋላ መጨመር አለባቸው። የሰነዱ ይዘት መመሪያ ነው፤ በራሱ የፈቃድ ወይም የሕጋዊ ውሳኔ ምትክ አይደለም።":"Each institution's official name, address, telephone number, working hours, service fees, required documents and processing times must be added after confirmation by that institution. This guide is informational and does not replace an official permit or legal decision.",
"አድራሻ፦ ከተቋሙ ይፋዊ ማረጋገጫ ይጠበቃል":"Address: awaiting official confirmation from the institution",
"ስልክ፦ ከተቋሙ ይፋዊ ማረጋገጫ ይጠበቃል":"Phone: awaiting official confirmation from the institution",
"የፈለጉት ተቋም ወይም አገልግሎት አልተገኘም። ሌላ ቃል ይሞክሩ።":"No matching institution or service was found. Try another search term.",
"ከንቲባ ፅ/ቤት":"Mayor's Office",
"ከተማና መሰረተ-ልማት ፅ/ቤት":"Urban Development and Infrastructure Office",
"ኮንስትራክሽን ፅ/ቤት":"Construction Office",
"መሬት ፅ/ቤት":"Land Administration Office",
"ኢንቨስትመንት ፅ/ቤት":"Investment Office",
"ገንዘብ ፅ/ቤት":"Finance Office",
"መንገድ ትራንስፖርት ፅ/ቤት":"Roads and Transport Office",
"ሲቪል ሰርቪስ ፅ/ቤት":"Civil Service Office",
"ምክር ቤት (የከተማ ምክር ቤት)":"City Council",
"ንግድና ገበያ ልማት ፅ/ቤት":"Trade and Market Development Office",
"ሥራና ክህሎት ፅ/ቤት":"Labor and Skills Office",
"ገቢዎች ፅ/ቤት":"Revenue Office",
"ወጣት፣ ስፖርት፣ ባህልና ቱሪዝም ፅ/ቤት":"Youth, Sports, Culture and Tourism Office",
"ሴቶችና ሕፃናት ፅ/ቤት":"Women and Children Affairs Office",
"ውሃ ፅ/ቤት (ውሃና ፍሳሽ)":"Water and Sewerage Office",
"ፖሊስ ፅ/ቤት":"Police Office",
"አመራርና መልካም አስተዳደር":"Leadership and Good Governance",
"ከተማ ፕላንና መሠረተ ልማት":"Urban Planning and Infrastructure",
"መሬትና ይዞታ አስተዳደር":"Land and Property Administration",
"ኢኮኖሚ፣ ንግድና ሥራ ዕድል":"Economy, Trade and Employment",
"አመራርና መንግሥታዊ አስተዳደር":"Leadership and Public Administration",
"ትራንስፖርትና ደህንነት":"Transport and Safety",
"ማኅበራዊ ልማትና ጥበቃ":"Social Development and Protection",
"የሥራ አስፈፃሚ አመራርና ቅንጅት":"Executive Leadership and Coordination",
"የሕዝብ ቅሬታና መልካም አስተዳደር":"Public Complaints and Good Governance",
"ሕዝብ ግንኙነትና ኮሙኒኬሽን":"Public Relations and Communications",
"የከተማ ፕላን":"Urban Planning",
"መሠረተ ልማት ዝርጋታና ጥገና":"Infrastructure Development and Maintenance",
"የከተማ ውበት፣ አረንጓዴ ልማትና ፅዳት":"Urban Beautification, Green Development and Sanitation",
"የግንባታ ፈቃድና ዲዛይን ምርመራ":"Construction Permits and Design Review",
"የግንባታ ቁጥጥርና የመጠቀሚያ ፈቃድ":"Construction Inspection and Occupancy Permits",
"የመንግሥት ፕሮጀክትና ኮንትራት":"Public Projects and Contracts",
"የይዞታ አስተዳደርና ካርታ":"Property Administration and Mapping",
"የመሬት ዝግጅት፣ ሊዝና ካሳ":"Land Preparation, Lease and Compensation",
"ካዳስተርና የይዞታ መረጃ":"Cadastre and Property Records",
"ማስፋፊያና ፕሮሞሽን":"Investment Promotion",
"ፈቃድና አንድ ማዕከል አገልግሎት":"Licensing and One-Stop Service",
"የፕሮጀክት ክትትልና ድጋፍ":"Project Monitoring and Support",
"በጀት ዝግጅትና ክትትል":"Budget Preparation and Monitoring",
"ክፍያ፣ ሂሳብና ኦዲት":"Payments, Accounts and Audit",
"መንግሥታዊ ግዥና ንብረት":"Public Procurement and Property",
"ትራንስፖርት ስምሪትና ቁጥጥር":"Transport Operations and Regulation",
"የተሽከርካሪና አሽከርካሪ ብቃት":"Vehicle and Driver Competency",
"የመንገድ ደህንነትና ትራፊክ":"Road Safety and Traffic",
"የሰው ኃይል ስምሪትና አስተዳደር":"Human Resources and Administration",
"የሠራተኛ መብትና ዲሲፕሊን":"Employee Rights and Discipline",
"የለውጥና የአገልግሎት ክትትል":"Reform and Service Monitoring",
"ሕግ ማውጣትና ውሳኔ":"Legislation and Decision-Making",
"ቋሚ ኮሚቴዎች ክትትልና ቁጥጥር":"Standing Committee Oversight",
"የሕዝብ ውክልናና ተሳትፎ":"Public Representation and Participation",
"የንግድ ምዝገባና ፈቃድ":"Business Registration and Licensing",
"ገበያ ልማትና ሸማቾች ጥበቃ":"Market Development and Consumer Protection",
"ኢንስፔክሽንና ሕግ ማስከበር":"Inspection and Law Enforcement",
"የሥራ ዕድልና ኢንተርፕራይዝ ልማት":"Employment and Enterprise Development",
"ክህሎት ሥልጠናና ሥራ ስምሪት":"Skills Training and Job Placement",
"የአሰሪና ሠራተኛ ጉዳይ":"Employer and Employee Affairs",
"የታክስ ከፋይ ምዝገባና አገልግሎት":"Taxpayer Registration and Services",
"ግብር አወሳሰን፣ አሰባሰብና ኦዲት":"Tax Assessment, Collection and Audit",
"የታክስ ሕግ ማስከበር":"Tax Law Enforcement",
"ወጣቶች ተሳትፎና ስብዕና ግንባታ":"Youth Participation and Personal Development",
"ስፖርት ልማትና ውድድር":"Sports Development and Competition",
"ባህልና ቱሪዝም":"Culture and Tourism",
"የሴቶች መብት፣ ተሳትፎና ማብቃት":"Women's Rights, Participation and Empowerment",
"የሕፃናት መብትና ደህንነት":"Children's Rights and Welfare",
"የመጠጥ ውሃ አቅርቦትና ስርጭት":"Drinking Water Supply and Distribution",
"ደንበኛ፣ ቆጣሪና ክፍያ":"Customer Service, Metering and Billing",
"መስመር ጥገናና ፍሳሽ":"Network Maintenance and Sewerage",
"ወንጀል መከላከልና ማኅበረሰብ አቀፍ ፖሊስ":"Crime Prevention and Community Policing",
"ወንጀል ምርመራና የፍትሕ ድጋፍ":"Criminal Investigation and Justice Support",
"ትራፊክ ፖሊስና አደጋ ቁጥጥር":"Traffic Police and Accident Prevention",
"የከተማውን አጠቃላይ የልማት፣ የመልካም አስተዳደርና የሰላም ሥራዎች መምራት፣ ተቋማትን ማቀናጀትና የሕዝብ ቅሬታዎችን ማስተናገድ።":"Lead the city's overall development, good-governance and peace initiatives, coordinate institutions and address public complaints.",
"የከተማዋን ዕድገት በፕላን መምራት፣ መሠረተ ልማቶችን ማስፋፋት፣ ውበትና ፅዳትን መጠበቅ።":"Guide urban growth through planning, expand infrastructure, and maintain city beautification and sanitation.",
"የግልና የመንግሥት ግንባታዎች በፀደቀ ዲዛይን፣ በደረጃና በጥራት እንዲከናወኑ መቆጣጠር።":"Ensure public and private construction follows approved designs, standards and quality requirements.",
"የከተማ መሬትን በዘመናዊ ሥርዓት መመዝገብና ማስተዳደር፣ ሕጋዊ ዋስትና ያለው የይዞታ አገልግሎት መስጠት።":"Register and administer urban land through a modern system and provide legally secure property services.",
"የሀገር ውስጥና የውጭ ባለሀብቶችን መሳብ፣ የአንድ ማዕከል ድጋፍ መስጠትና ፕሮጀክቶች ወደ ሥራ እንዲገቡ ማገዝ።":"Attract domestic and foreign investors, provide one-stop support and help projects become operational.",
"የከተማ አስተዳደሩን የፋይናንስ ሀብት በሕግና በግልፅነት ማስተዳደር፣ በጀትን፣ ክፍያን፣ ግዥንና ንብረትን መቆጣጠር።":"Manage the administration's financial resources lawfully and transparently, overseeing budgets, payments, procurement and assets.",
"ደህንነቱ የተጠበቀና ቀልጣፋ የሕዝብ/ጭነት ትራንስፖርት ማረጋገጥና የትራፊክ አደጋን መቀነስ።":"Ensure safe and efficient passenger and freight transport and reduce traffic accidents.",
"ብቃትና ሥነ ምግባር ያለው የመንግሥት ሠራተኛ በመገንባት ፍትሃዊና ቀልጣፋ የሕዝብ አገልግሎትን ማጠናከር።":"Build a competent and ethical public workforce to strengthen fair and efficient public services.",
"የከተማውን ነዋሪ ሕዝብ መወከል፣ ሕጎችንና ደንቦችን ማውጣት፣ ሥራ አስፈፃሚውን መቆጣጠር።":"Represent city residents, enact laws and regulations, and oversee the executive branch.",
"ፍትሃዊና ዘመናዊ የንግድ ሥርዓት ማጠናከር፣ ገበያን ማረጋጋትና የሸማቾችን መብት ማስከበር።":"Strengthen a fair and modern trading system, stabilize markets and protect consumer rights.",
"የሥራ ፈላጊዎችን በክህሎት ማብቃት፣ ኢንተርፕራይዞችን ማደራጀትና ዘላቂ የሥራ ዕድል መፍጠር።":"Equip job seekers with skills, organize enterprises and create sustainable employment opportunities.",
"የከተማዋን ገቢ በፍትሃዊነትና በብቃት መሰብሰብ፣ የታክስ ሕግ ተገዢነትን ማሳደግ።":"Collect city revenue fairly and efficiently and improve tax compliance.",
"የወጣቶች ተሳትፎን ማሳደግ፣ ስፖርትን ማስፋፋት፣ የባህልና የቱሪዝም ሀብቶችን መጠበቅና ማልማት።":"Increase youth participation, promote sports, and protect and develop cultural and tourism resources.",
"የሴቶችን እኩል ተሳትፎና ኢኮኖሚያዊ ተጠቃሚነት ማሳደግ፣ የሕፃናትን መብትና ደህንነት መጠበቅ።":"Promote women's equal participation and economic empowerment and protect children's rights and welfare.",
"ለነዋሪዎች ንፁህና በቂ የመጠጥ ውሃ ማቅረብ፣ የፍሳሽ አወጋገድ አገልግሎት መስጠት።":"Provide residents with clean and sufficient drinking water and sewerage services.",
"ሕገ መንግሥቱንና ሕግን ማስከበር፣ ወንጀልን መከላከልና መመርመር፣ የከተማዋን ሰላምና ደህንነት መጠበቅ።":"Uphold the Constitution and laws, prevent and investigate crime, and maintain the city's peace and security.",
"የካቢኔ ስብሰባዎችን ማዘጋጀት፣ ውሳኔዎችን ማስተላለፍና አፈፃፀማቸውን መከታተል":"Organize cabinet meetings, communicate decisions and monitor their implementation",
"የሴክተር ቢሮዎችና የክፍለ ከተሞች/ቀበሌዎች ሥራ ማቀናጀትና መደገፍ":"Coordinate and support sector offices, sub-cities and kebeles",
"የስትራቴጂክና ዓመታዊ ዕቅዶችን መገምገም፣ ከክልል፣ ከፌዴራልና ከአጋር አካላት ጋር መተባበር":"Review strategic and annual plans and work with regional, federal and partner institutions",
"በመንግሥት አገልግሎት ላይ የሚቀርቡ ቅሬታዎችንና አቤቱታዎችን መቀበልና መመርመር":"Receive and investigate complaints and petitions about public services",
"ለሚመለከታቸው ተቋማት የማስተካከያ እርምጃ እንዲወሰድ ማስተባበር":"Coordinate corrective action with the relevant institutions",
"የሕዝብ ውይይትና የግብረ መልስ መድረኮችን ማዘጋጀት":"Organize public consultations and feedback forums",
"የከተማውን ውሳኔዎች፣ መመሪያዎችና የልማት ሥራዎች ለሕዝብ ማሳወቅ":"Inform the public about city decisions, directives and development activities",
"የይፋዊ ጉብኝቶች፣ ጋዜጣዊ መግለጫዎችና ፕሮቶኮል ሥነ ሥርዓቶችን ማስተባበር":"Coordinate official visits, press briefings and protocol events",
"መሪ ፕላን፣ መዋቅራዊ ፕላንና የአካባቢ ልማት ፕላን ማዘጋጀትና ማሻሻል":"Prepare and update master plans, structural plans and local development plans",
"የፕላን ስምምነትና የመሬት አጠቃቀም ማረጋገጫ መስጠት":"Issue planning conformity and land-use confirmations",
"ግንባታና የመሬት አጠቃቀም ከፀደቀው ፕላን ጋር መጣጣሙን መከታተል":"Monitor construction and land use for compliance with approved plans",
"የኮብልስቶን፣ ጠጠርና አስፋልት መንገዶችን መገንባትና መጠገን":"Build and maintain cobblestone, gravel and asphalt roads",
"የጎርፍ መውረጃ ቦዮችንና ድልድዮችን መገንባትና መጠገን":"Build and maintain drainage channels and bridges",
"የመንገድ ዳር መብራቶችን መዘርጋትና መጠገን":"Install and maintain street lighting",
"ፓርኮችንና አረንጓዴ ቦታዎችን ማልማትና መንከባከብ":"Develop and maintain parks and green spaces",
"ደረቅ ቆሻሻን ማሰባሰብ፣ ማጓጓዝና ማስወገድ":"Collect, transport and dispose of solid waste",
"የሕዝብ መፀዳጃ ቤቶችንና የቄራ አገልግሎቶችን በንፅህና ማስተዳደር":"Maintain public toilets and slaughterhouse services in hygienic conditions",
"የመኖሪያ፣ የንግድ፣ የኢንዱስትሪና የተቋማት ዲዛይን መመርመር":"Review residential, commercial, industrial and institutional building designs",
"አዲስ፣ የማስፋፊያ፣ የዕድሳትና የማፍረሻ ፈቃድ መስጠት":"Issue new construction, expansion, renovation and demolition permits",
"የፈቃድ እድሳትና የዲዛይን ለውጥ ጥያቄዎችን መገምገም":"Review permit-renewal and design-change requests",
"ግንባታዎች በፀደቀው ዲዛይንና ፈቃድ መሠረት መከናወናቸውን መቆጣጠር":"Inspect construction to ensure compliance with approved designs and permits",
"ያለፈቃድ ግንባታና ማስፋፊያን መከላከል፣ ሕጋዊ እርምጃ መውሰድ":"Prevent unauthorized construction and extensions and take lawful action",
"ለአገልግሎት ዝግጁ የሆኑ ሕንፃዎችን አረጋግጦ የመጠቀሚያ ፈቃድ መስጠት":"Inspect completed buildings and issue occupancy permits",
"የጨረታ ሰነድና የዋጋ ግምት (BOQ) ማዘጋጀት":"Prepare tender documents and bills of quantities (BOQs)",
"የተቋራጮችና አማካሪዎች አፈፃፀም፣ ጥራትና የክፍያ ሰርተፊኬት መከታተል":"Monitor contractor and consultant performance, quality and payment certificates",
"የተጠናቀቁ ፕሮጀክቶችን ጊዜያዊና የመጨረሻ ርክክብ መፈፀም":"Conduct provisional and final handover of completed projects",
"የነባርና የሊዝ ይዞታ ማረጋገጫ ካርታ/ደብተር ማዘጋጀትና መስጠት":"Prepare and issue certificates and maps for existing and leasehold properties",
"በሽያጭ፣ በስጦታ፣ በውርስና በፍርድ ውሳኔ የይዞታ ስም ዝውውር ማከናወን":"Process property transfers through sale, gift, inheritance or court order",
"ይዞታን መቀላቀል፣ መከፋፈል፣ ወሰን ማስከበርና የጠፋ ካርታ ምትክ መስጠት":"Merge or subdivide properties, verify boundaries and replace lost maps",
"ለመኖሪያ፣ ለንግድ፣ ለኢንዱስትሪና ለማኅበራዊ አገልግሎት መሬት ማዘጋጀትና በሕጋዊ ሥርዓት ማስተላለፍ":"Prepare and legally allocate land for residential, commercial, industrial and social-service uses",
"ለልማት ተነሺዎች የንብረት ካሳ ግምት ማካሄድና ተለዋጭ ቦታ ማዘጋጀት":"Assess property compensation and arrange replacement sites for people displaced by development",
"የሊዝ ውልና ክፍያ አፈፃፀም መከታተል":"Monitor lease agreements and payments",
"የይዞታ መረጃን በካዳስተር ሥርዓት መመዝገብና የመረጃ ቋት ማደራጀት":"Register property information in the cadastre and maintain the database",
"በይዞታ ላይ የተጣሉ እግዶችን መመዝገብና ሕጋዊ ሲሆን ማንሳት":"Record property restrictions and remove them when legally authorized",
"የዕዳና እግድ ሁኔታ ማረጋገጫ ለሚመለከታቸው አካላት መስጠት":"Provide debt and encumbrance status confirmations to authorized parties",
"የከተማውን የኢንቨስትመንት አማራጮችና ማበረታቻዎች ማጥናትና ማስተዋወቅ":"Research and promote the city's investment opportunities and incentives",
"የኢንቨስትመንት ፎረሞችና የባለሀብቶች ውይይት ማዘጋጀት":"Organize investment forums and investor consultations",
"የፕሮጀክት ፕሮፖዛል መገምገም፣ ፈቃድ መስጠት፣ ማደስና ማሻሻል":"Review project proposals and issue, renew or amend permits",
"ከመሬት ፅ/ቤት ጋር በመቀናጀት የመሬት ጥያቄ ማመቻቸት":"Coordinate land requests with the Land Administration Office",
"ለቀረጥ ማበረታቻ፣ ብድርና የመሠረተ ልማት ግንኙነት የድጋፍ ደብዳቤዎችን ማዘጋጀት":"Prepare support letters for tax incentives, financing and infrastructure connections",
"ፈቃድ የወሰዱ ፕሮጀክቶች በውላቸው መሠረት መተግበራቸውን መከታተል":"Monitor licensed projects to ensure they comply with their agreements",
"የፕሮጀክት ማነቆዎችን ለመፍታት ማስተባበርና የሕግ ተገዢነትን መከታተል":"Coordinate solutions to project bottlenecks and monitor legal compliance",
"ዓመታዊ መደበኛና ካፒታል በጀት ማዘጋጀትና ለምክር ቤት ማቅረብ":"Prepare annual recurrent and capital budgets and submit them to the council",
"የፀደቀ በጀትን ለተቋማት ማሳወቅ፣ የበጀት ዝውውርና ተጨማሪ በጀት ጥያቄዎችን ማስተናገድ":"Communicate approved budgets and process budget reallocations and supplementary requests",
"የበጀት አጠቃቀምና የፋይናንስ አፈፃፀም ሪፖርት መከታተል":"Monitor budget utilization and financial performance reports",
"የመንግሥት ሠራተኞች ደመወዝና የፕሮጀክት/ሥራ ማስኬጃ ክፍያዎችን መፈፀም":"Process public-employee salaries and project and operational payments",
"የገቢና ወጪ ሂሳብ መመዝገብና ሪፖርት ማዘጋጀት":"Record revenue and expenditure and prepare financial reports",
"የውስጥ ኦዲትና የፋይናንስ ቁጥጥር ማድረግ":"Conduct internal audits and financial controls",
"የጋራ ግዥዎችን በግልፅ የጨረታ ሥርዓት መፈፀም":"Conduct public procurement through transparent tender procedures",
"የመንግሥት ንብረትን መመዝገብ፣ መቆጣጠር፣ ማስጠገንና በሕግ መሠረት ማስወገድ":"Register, control, maintain and lawfully dispose of public assets",
"ታክሲ፣ ባጃጅና አውቶቡስ የሕዝብ ትራንስፖርት መስመርና ስምሪት ማደራጀት":"Organize public transport routes and operations for taxis, bajajs and buses",
"ታሪፍንና የመናኸሪያ አገልግሎትን መቆጣጠር":"Regulate fares and terminal services",
"የትራንስፖርት ማኅበራትን ማደራጀትና አፈፃፀማቸውን መከታተል":"Organize transport associations and monitor their performance",
"ዓመታዊ የተሽከርካሪ ቴክኒክ ምርመራ (ቦሎ) መቆጣጠር":"Oversee annual vehicle technical inspections",
"የአሽከርካሪ ማሰልጠኛዎችን መቆጣጠር፣ የመንጃ ፈቃድ ፈተና፣ አዲስ ፈቃድና እድሳት ማከናወን":"Oversee driver training and administer driving tests, new licenses and renewals",
"የተሽከርካሪ ባለቤትነት፣ ስም ዝውውርና ሰሌዳ አገልግሎት":"Provide vehicle ownership transfers and plate services",
"የትራፊክ ምልክቶችን፣ ማቋረጫዎችንና መብራቶችን መትከል/መንከባከብ":"Install and maintain traffic signs, crossings and signals",
"ለአሽከርካሪዎችና ለሕዝብ የመንገድ ደህንነት ግንዛቤ መስጠት":"Promote road-safety awareness among drivers and the public",
"ቅጥር፣ ደረጃ እድገት፣ ዝውውርና ምደባ በሲቪል ሰርቪስ ሕግ መሠረት መከናወኑን ማረጋገጥ":"Ensure recruitment, promotion, transfer and placement comply with civil-service law",
"የሠራተኞች የግል ማኅደርና የሰው ኃይል መረጃ ሥርዓት ማደራጀት":"Maintain employee files and human-resource information systems",
"የሥራ መደቦች ምዘናና የመዋቅር ማሻሻያ ጥናት ማካሄድ":"Conduct job evaluations and organizational-structure reviews",
"የጡረታ፣ የዓመት ፈቃድ፣ የሕክምናና የሥራ ላይ አደጋ ጥቅማጥቅሞችን ማስከበር":"Safeguard pension, annual leave, medical and workplace-injury benefits",
"የሠራተኞች የአስተዳደር ቅሬታና የዲሲፕሊን ይግባኝ መመርመር":"Review employee administrative complaints and disciplinary appeals",
"ተቋማት የዜጎች ቻርተር መስፈርትን ማሟላታቸውን መከታተል":"Monitor institutions' compliance with citizen-charter standards",
"የአቅም ግንባታ ሥልጠናና የሥራ አፈፃፀም ምዘና ሥርዓት መምራት":"Lead capacity-building training and performance-appraisal systems",
"የከተማውን ደንቦችና መመሪያዎች መመርመርና ማፅደቅ":"Review and approve city regulations and directives",
"ዓመታዊ ዕቅድ፣ በጀትና በሕግ የተመደቡ ሹመቶችን መገምገም/ማፅደቅ":"Review and approve annual plans, budgets and legally designated appointments",
"መደበኛና አስቸኳይ ጉባኤዎችን ማካሄድ፣ ውሳኔዎችን ይፋ ማድረግ":"Hold regular and emergency sessions and publish decisions",
"በቋሚ ኮሚቴዎች የተቋማትን ሥራ መገምገም":"Review institutional performance through standing committees",
"የልማት ፕሮጀክቶችን ጥራትና የአገልግሎት ቅልጥፍና በመስክ መከታተል":"Monitor development-project quality and service efficiency in the field",
"በኦዲት ግኝቶች ላይ ተጠያቂነት መጠየቅ":"Demand accountability for audit findings",
"ከመራጮች ጋር በመገናኘት ቅሬታና የልማት ፍላጎት መሰብሰብ":"Engage constituents to collect complaints and development priorities",
"የሕዝብ ጥያቄዎችን ለሥራ አስፈፃሚው አካል ማቅረብና ምላሽ መከታተል":"Refer public requests to the executive and follow up on responses",
"አዲስ የንግድ ሥራና የንግድ ስም ምዝገባ፣ ፈቃድ መስጠት":"Register new businesses and trade names and issue licenses",
"ዓመታዊ ፈቃድ እድሳት፣ የዘርፍ ማሻሻያ፣ ምትክና ስረዛ":"Process annual license renewals, amendments, replacements and cancellations",
"ለተለያዩ የንግድ ዘርፎች የብቃት ማረጋገጫ መስጠት":"Issue competency certificates for different business sectors",
"የመሠረታዊ ፍጆታ ዕቃዎች አቅርቦትና ስርጭት መከታተል":"Monitor the supply and distribution of essential goods",
"የዋጋ ጥናት ማካሄድና ገበያን ለማረጋጋት መሥራት":"Conduct price studies and support market stabilization",
"የሚዛንና መለኪያ ትክክለኛነትን እና የምርቶች ጊዜ ገደብን መቆጣጠር":"Check measurement accuracy and product expiry dates",
"ያለ ፈቃድ ንግድ፣ ምርት መደበቅና ሕገወጥ የዋጋ ጭማሪን መቆጣጠር":"Control unlicensed trade, hoarding and unlawful price increases",
"በሕገወጥ ድርጊቶች ላይ በሕግ መሠረት አስተዳደራዊ እርምጃ መውሰድ":"Take lawful administrative action against illegal practices",
"ሥራ ፈላጊዎችን መመዝገብና በማኅበር/በግል ኢንተርፕራይዝ ማደራጀት":"Register job seekers and organize them into cooperatives or private enterprises",
"ለጥቃቅንና አነስተኛ ኢንተርፕራይዞች የሥራና የመሸጫ ቦታ ማመቻቸት":"Facilitate work and sales premises for micro and small enterprises",
"የብድር፣ የሂሳብ አያያዝና የገበያ ትስስር ድጋፍ ማመቻቸት":"Facilitate access to credit, bookkeeping support and market linkages",
"የሥራ ፈጠራ፣ የንግድ ዕቅድና የቴክኒክ/ሙያ ሥልጠና መስጠት":"Provide entrepreneurship, business-planning and technical/vocational training",
"የሥራ አገናኝ ኤጀንሲዎችን መቆጣጠርና የሥራ ስምሪት ማገዝ":"Regulate employment agencies and support job placement",
"በአሰሪና ሠራተኛ መካከል የሚነሱ የሥራ ክርክሮችን ማስታረቅ/መፍታት":"Mediate and resolve labor disputes between employers and employees",
"የሥራ ቦታ ደህንነትና ጤና ቁጥጥር ማካሄድ":"Inspect workplace health and safety",
"የግብር ከፋይ መለያ ቁጥር (TIN)ና የተጨማሪ እሴት ታክስ (VAT) ምዝገባ":"Register taxpayers for TIN and VAT",
"የግብር ከፋይ መረጃ ማዘመንና የታክስ ክሊራንስ መስጠት":"Update taxpayer records and issue tax-clearance certificates",
"ስለ ታክስ ሕግና አሠራር ምክርና ግንዛቤ መስጠት":"Provide guidance and awareness on tax laws and procedures",
"በሰነድና በግምት መሠረት ግብር መወሰንና መሰብሰብ":"Assess and collect taxes based on records and applicable estimates",
"የግብር ከፋዮችን የሂሳብ መዝገብ መመርመርና የታክስ ኦዲት ማካሄድ":"Examine taxpayer accounts and conduct tax audits",
"የሥራ ግብር፣ የኪራይ ገቢና ሌሎች የማዘጋጃ ቤት ገቢዎችን መሰብሰብ":"Collect employment tax, rental income and other municipal revenues",
"የካሽ ሬጂስተር አጠቃቀምንና ደረሰኝ አሰጣጥን መቆጣጠር":"Monitor cash-register use and receipt issuance",
"ውዝፍ የግብር እዳን መከታተልና በሕግ መሠረት ማስከፈል":"Follow up outstanding tax debts and collect them lawfully",
"የወጣቶች ማዕከላትን ማደራጀትና በመዝናኛ፣ ቤተ መፃሕፍትና ሥልጠና ማጠናከር":"Organize youth centers and strengthen recreation, library and training services",
"የወጣቶች በጎ ፈቃድ ሥራና ከሱስ መከላከያ ፕሮግራሞችን ማስተባበር":"Coordinate youth volunteer work and addiction-prevention programs",
"የወጣት ማኅበራትን መደገፍና ተሳትፎን ማበረታታት":"Support youth associations and encourage participation",
"የማኅበረሰብ አቀፍ ስፖርትን ማስፋፋትና ማዘውተሪያ ስፍራዎችን ማልማት":"Promote community sports and develop sports facilities",
"የስፖርት ክለቦችንና ፌዴሬሽኖችን መደገፍ፣ ውድድሮችን ማዘጋጀት":"Support sports clubs and federations and organize competitions",
"ታሪካዊ፣ ባህላዊና ተፈጥሯዊ መስህቦችንና ቅርሶችን መመዝገብና መጠበቅ":"Document and protect historical, cultural and natural attractions and heritage",
"የቱሪዝም ተቋማትን ደረጃ መከታተልና ቱሪዝምን ማስተዋወቅ":"Monitor tourism-facility standards and promote tourism",
"የኪነ ጥበብ ክበባትና ባህላዊ ፌስቲቫሎችን ማዘጋጀት":"Organize arts clubs and cultural festivals",
"በፖለቲካዊ፣ ኢኮኖሚያዊና ማኅበራዊ ዘርፎች እኩል ተሳትፎን ማበረታታት":"Promote equal participation in political, economic and social activities",
"የቁጠባና ብድር ማኅበራትን በማደራጀት የሴቶችን ኢኮኖሚያዊ አቅም ማሳደግ":"Strengthen women's economic capacity through savings and credit groups",
"ፆታዊ ጥቃትንና ጎጂ ልማዶችን መከላከል፣ ለተጎጂዎች ድጋፍ ማመቻቸት":"Prevent gender-based violence and harmful practices and support survivors",
"የሕፃናት ጉልበት ብዝበዛን፣ ሕገወጥ ዝውውርንና ጥቃትን መከላከል":"Prevent child labor exploitation, trafficking and abuse",
"ለተጋላጭ ሕፃናት ማኅበረሰብ አቀፍ ድጋፍና የትምህርት ቁሳቁስ ማመቻቸት":"Arrange community support and educational materials for vulnerable children",
"የሕፃናት ፓርላማና የመብት ክበባትን ማቋቋምና ማጠናከር":"Establish and strengthen children's parliaments and rights clubs",
"የውሃ ምንጮችን፣ ማጠራቀሚያዎችንና የማከፋፈያ መስመሮችን ማስተዳደር":"Manage water sources, reservoirs and distribution networks",
"የውሃ ጥራትን በላቦራቶሪ መመርመርና ንፅህናውን መጠበቅ":"Test water quality in laboratories and maintain water safety",
"ፍትሃዊ ስርጭት እንዲኖር የፈረቃ መርሃ ግብር ማዘጋጀት":"Prepare water-supply schedules to ensure fair distribution",
"አዲስ የውሃ መስመር ጥያቄ መቀበል፣ መስመር መዘርጋትና ቆጣሪ መግጠም":"Receive new water-connection requests, install pipes and fit meters",
"ወርሃዊ ቆጣሪ ንባብ፣ የፍጆታ ሂሳብና ክፍያ ማስተናገድ":"Read meters monthly and manage consumption bills and payments",
"ቆጣሪ መቀየር፣ የደንበኛ ስም ዝውውርና የሂሳብ ቅሬታ መፍታት":"Replace meters, transfer customer accounts and resolve billing complaints",
"የውሃ መስመር ስብራትና ብክነትን በአስቸኳይ መጠገን":"Urgently repair water-main breaks and leaks",
"የፍሳሽ መስመሮችንና ቦዮችን መዘርጋትና መጠገን":"Install and maintain sewer lines and drains",
"የመፀዳጃ ቤት ፍሳሽ በማንሻ ተሽከርካሪ ማንሳት":"Provide septic and toilet-waste removal services",
"በቀበሌዎችና ቀጠናዎች የእግረኛና የተሽከርካሪ ጥበቃ ማካሄድ":"Conduct foot and vehicle patrols in kebeles and neighborhoods",
"ማኅበረሰብ አቀፍ ፖሊስን ማጠናከርና ነዋሪዎችን ማስተባበር":"Strengthen community policing and coordinate with residents",
"የመንግሥት ተቋማትንና ሕዝባዊ ዝግጅቶችን ደህንነት መጠበቅ":"Protect public institutions and public events",
"የወንጀል ሪፖርት መቀበል፣ የወንጀል ስፍራን መጠበቅና ምርመራ ማካሄድ":"Receive crime reports, secure incident scenes and conduct investigations",
"በሕግ አግባብ ማስረጃ ማሰባሰብና የምርመራ መዝገብ ለአቃቤ ሕግ ማስተላለፍ":"Collect evidence lawfully and submit investigation files to prosecutors",
"የወንጀል ሪከርድ/የአሻራ ማረጋገጫ አገልግሎት":"Provide criminal-record and fingerprint verification services",
"የመንገድ ትራፊክ ፍሰትን መቆጣጠርና መጨናነቅን መፍታት":"Manage traffic flow and address congestion",
"የትራፊክ ሕግ ጥሰቶችን መቆጣጠር፣ አደጋ ሲከሰት የሕይወት አድንና ምርመራ ማከናወን":"Enforce traffic laws and provide rescue and investigation services after accidents"
};
const attrMap={
"ተቋም ወይም አገልግሎት ፈልግ":"Search institutions or services",
"ለምሳሌ፦ የግንባታ ፈቃድ፣ የግብር ክሊራንስ፣ ውሃ...":"For example: construction permit, tax clearance, water...",
"አስተያየት ይጻፉ...":"Write a comment..."
};
const originals=new WeakMap(),savedAttrs=new WeakMap();
function translateValue(original,lang){
 if(lang!=="en")return original;
 if(M[original.trim()])return original.replace(original.trim(),M[original.trim()]);
 return original
  .replace(/ይፋዊ ገጽ/g,"Official page")
  .replace(/ዝርዝሩን ይክፈቱ/g,"Open details")
  .replace(/ወደ መነሻ ተመለስ/g,"Back to Home")
  .replace(/ወደ ዜናዎች ተመለስ/g,"Back to News")
  .replace(/ወደድኩት/g,"Liked").replace(/ላይክ/g,"Like")
  .replace(/አስተያየቶች/g,"Comments").replace(/አስተያየት/g,"Comment")
  .replace(/ጎብኚ/g,"Visitor").replace(/ላክ/g,"Send")
  .replace(/ፎቶ/g,"Photo")
  .replace(/(\\d+)\\s*ተቋማት ተገኝተዋል/g,"$1 institutions found")
  .replace(/(\\d+)\\s*ተቋማት/g,"$1 institutions")
  .replace(/(\\d+)\\s*ላይክ/g,"$1 likes")
  .replace(/(\\d+)\\s*አስተያየት/g,"$1 comments");
}
function skip(el){
 return !!el.closest(".news-post-text,.news-ticker-copy b,.news-photo-viewer figcaption");
}
function walk(scope,lang){
 if(!scope)return;
 const walker=document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);
 let n;while((n=walker.nextNode())){
  if(skip(n.parentElement))continue;
  if(!originals.has(n))originals.set(n,n.nodeValue);
  const original=originals.get(n);
  const next=translateValue(original,lang);
  if(n.nodeValue!==next)n.nodeValue=next;
 }
 scope.querySelectorAll("input,textarea,select,[aria-label],[title]").forEach(el=>{
  for(const a of ["placeholder","aria-label","title"]){
   if(!el.hasAttribute(a))continue;
   let v=savedAttrs.get(el);if(!v){v={};savedAttrs.set(el,v);}
   if(!(a in v))v[a]=el.getAttribute(a);
   const original=v[a],key=original.trim();
   el.setAttribute(a,lang==="en"?(attrMap[key]||original):original);
  }
 });
}
function apply(){
 const lang=getLang();
 walk(document.querySelector(".news-ticker-section"),lang);
 walk(document.getElementById("newsFeedPanel"),lang);
 walk(document.querySelector("#detailContent .institution-directory"),lang);
}
let queued=false;
const observer=new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;apply();});});
observer.observe(document.body,{childList:true,subtree:true,characterData:true});
const select=document.getElementById("siteLanguage");
if(select)select.addEventListener("change",()=>setTimeout(apply,0));
window.addEventListener("storage",e=>{if(e.key==="ekaSiteLanguage")apply();});
window.addEventListener("eka-language-change",apply);
apply();
})();