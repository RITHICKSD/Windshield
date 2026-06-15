/* ==========================================================================
   JAVASCRIPT CORE LOGIC: OptiShield Mobile Calibration & ADAS
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // -------------------------------------------------------------
    // 1. Translations & Direction (LTR/RTL) Dictionary
    // -------------------------------------------------------------
    const translations = {
        en: {
            // Navigation
            "nav-home": "Home",
            "nav-home1": "Home 1",
            "nav-home2": "Home 2",
            "nav-about": "About Us",
            "nav-services": "Services",
            "nav-contact": "Contact Us",
            
            // Home 1 Hero
            "h1-badge": "Mobile ADAS Calibration Experts",
            "h1-title": "Precision Safety, Delivered <br><span class='gradient-text'>To Your Doorstep</span>",
            "h1-desc": "When your windshield is replaced, your safety cameras must be recalibrated. Our certified mobile technicians bring OEM-grade calibration systems directly to your home or office.",
            "cta-schedule": "Schedule Mobile Service",
            "cta-learn": "Explore ADAS Services",
            "stat-oem": "OEM Compliance",
            "stat-time": "Average Service Time",
            "stat-cars": "Vehicles Calibrated",
            "tech-badge-title": "Active Calib System",
            "tech-badge-desc": "Precision Radar & Camera Align",

            // Home 1 Section 2: Systems
            "s2-subtitle": "Our Specializations",
            "s2-title": "ADAS Systems We Calibrate",
            "s2-desc": "We ensure every smart sensor and camera on your vehicle is aligned within millimeter precision of original factory settings.",
            "s2-c1-title": "Lane Keep Assist (LKA)",
            "s2-c1-desc": "Maintains vehicle alignment inside lane markers. Crucial after windshield swap as cameras sit right behind the rearview mirror.",
            "s2-c2-title": "Adaptive Cruise Control (ACC)",
            "s2-c2-desc": "Maintains safe distance from vehicles ahead. Calibrated using specialized dynamic on-road test setups.",
            "s2-c3-title": "Blind Spot Monitoring",
            "s2-c3-desc": "Detects vehicles in your blind zones. We calibrate radar sensors embedded in side mirrors and rear bumpers.",
            "s2-c4-title": "Forward Collision Warning",
            "s2-c4-desc": "Triggers emergency braking to prevent frontal impacts. Demands absolute target alignment standards.",
            "s2-c5-title": "360° Surround View",
            "s2-c5-desc": "Stitches multiple camera feeds for a birds-eye view. Requires multi-point targeting calibration mats.",
            "s2-c6-title": "Traffic Sign Recognition",
            "s2-c6-desc": "Reads speed limits and warning signs. Aligned to prevent false speed reading reports.",

            // Home 1 Section 3: How it works
            "s3-subtitle": "Simplified Safety",
            "s3-title": "Our Mobile Calibration Process",
            "s3-desc": "We bring a fully-equipped mobile lab to your vehicle, conducting a comprehensive multi-step recalibration.",
            "s3-step1-title": "Schedule & Info",
            "s3-step1-desc": "Enter your vehicle details online or call us. We verify the specific camera requirements based on your VIN.",
            "s3-step2-title": "Mobile Dispatch",
            "s3-step2-desc": "A certified technician arrives in a specialized service van with targeting boards and advanced diagnostic tools.",
            "s3-step3-title": "Pre-Diagnostic Scan",
            "s3-step3-desc": "We interface with your vehicle's OBD-II port, reading existing diagnostic codes and verifying camera health.",
            "s3-step4-title": "Precision Alignment",
            "s3-step4-desc": "Depending on vehicle model, we conduct physical target setup (Static) or road-run alignment (Dynamic).",
            "s3-step5-title": "Post-Scan & Test",
            "s3-step5-desc": "We generate a detailed digital calibration report, showing successful alignment logs and system status.",
            "s3-step6-title": "Safe To Drive",
            "s3-step6-desc": "Your safety systems are certified functional. We handle direct-to-insurance billing so you pay zero out of pocket.",

            // Home 1 Section 4: Why Us
            "why-subtitle": "Why OptiShield?",
            "why-title": "Setting The Benchmark For Safety Recalibration",
            "why-desc": "ADAS systems are designed to save lives, but only when they are aligned perfectly. Even a 1-degree camera misalignment can lead to critical system failure on the highway.",
            "why-exp": "Years Combined Auto Tech Experience",
            "why-b1-title": "Certified Technicians",
            "why-b1-desc": "All our professionals are ASE & ADAS certified with extensive brand-specific training.",
            "why-b2-title": "Ultimate Mobile Convenience",
            "why-b2-desc": "No need to leave your car at a dealership for hours. We come directly to you.",
            "why-b3-title": "Insurance Approved Billing",
            "why-b3-desc": "We work with all major insurers. Most calibrations are covered 100% with no deductible.",
            "why-b4-title": "Dealer Toolkits, Better Price",
            "why-b4-desc": "We use factory diagnostic setups at a fraction of standard dealership rates.",

            // Home 1 Section 5: Simulator
            "sim-subtitle": "Interactive Demo",
            "sim-title": "Vehicle Sensors Calibration Blueprint",
            "sim-desc": "Click on different car sensor zones below to see which system governs it and when recalibration is mandatory.",

            // Home 1 Section 6: Booking Form
            "book-badge": "Book Online",
            "book-title": "Ready to Recalibrate? <br>Get Your Free Quote Now",
            "book-desc": "Our booking process is fast, simple, and insurance-approved. Let us know your vehicle and your location, and we will handle the rest.",
            "bf-1": "Certified ADAS Techs",
            "bf-2": "Same-day Mobile Dispatch",
            "bf-3": "Direct Insurance Billing",
            "form-year": "Year",
            "form-make": "Make",
            "form-model": "Model",
            "form-service": "Required Service",
            "opt-1": "Windshield Replacement & Calibration",
            "opt-2": "ADAS Calibration Only",
            "opt-3": "OBD-II Pre/Post Diagnostic Scan",
            "form-submit": "Get Instantly Connected",
            "success-title": "Request Received!",
            "success-desc": "An ADAS scheduling specialist will contact you shortly to confirm your mobile dispatch details.",

            // Home 2 Hero
            "h2-badge": "Mobile Calibration Command",
            "h2-title": "Auto Glass Safety <br><span class='gradient-text-alt'>Redefined</span>",
            "h2-desc": "Don't risk driving with uncalibrated safety cameras. We provide precise dynamic and static recalibrations at your home or work place with industry-certified precision guarantee.",
            "cta-who": "Who We Are",
            "fl-card-title": "Millimeter Accuracy",
            "fl-card-desc": "Laser-Guided Targeting",

            // Home 2 Section 2: Coverage Checker
            "cov-subtitle": "Dispatch Availability",
            "cov-title": "Mobile Units Standing By",
            "cov-desc": "Our specialized calibration vans are dispersed globally to reach you fast. Enter your zip code below to check instant dispatch availability for calibration teams in your region.",
            "cov-btn": "Check Location",
            "loc-1": "Metro Region Service Coverage",
            "loc-2": "Suburban Mobile Support Groups",
            "loc-3": "Same-Day Urgent Dispatch Windows",
            "map-status": "14 Mobile Units Active Today",

            // Home 2 Section 3: Lookup
            "lookup-subtitle": "Is Your Car Equipped?",
            "lookup-title": "ADAS Systems By Car Brand",
            "lookup-desc": "Almost all modern vehicles (2016 and newer) are integrated with front-facing camera systems. Choose your brand to see what system name we calibrate.",

            // Home 2 Section 4: Reviews
            "rev-subtitle": "Safety Testimonials",
            "rev-title": "What Drivers Say About OptiShield",
            "rev-desc": "Read reviews from real drivers whose safety features were saved or restored back to perfection by our teams.",

            // Home 2 Section 5: Standards
            "std-subtitle": "Compliance Standards",
            "std-title": "OEM-Compliant Diagnostic Calibrations",
            "std-desc": "Every calibration procedure is executed in strict alignment with guidelines specified by automotive safety bodies and vehicle manufacturers. We deliver nothing less than dealership-grade compliance.",

            // Home 2 Section 6: Calculator
            "est-subtitle": "Instant Estimate",
            "est-title": "ADAS Service Cost Calculator",
            "est-desc": "Determine your estimated out-of-pocket costs based on your service requirements and insurance coverage options.",
            "calc-serv": "Service Type",
            "calc-ins": "Insurance Coverage",
            "calc-md": "Calibration Procedure",
            "calc-est-title": "Your Estimated Cost",
            "calc-cta": "Lock In This Quote",

            // About Hero
            "ab-hero-subtitle": "Our Corporate Mission",
            "ab-hero-title": "Ensuring Road Safety, <br><span class='gradient-text'>One Camera At A Time</span>",
            "ab-hero-desc": "Learn how OptiShield transitioned from a traditional auto glass repair shop to the region's leading pioneer in mobile ADAS safety alignment technologies.",

            // About Section 2: Story
            "story-subtitle": "The OptiShield Journey",
            "story-title": "From Glass Repair To Smart Automotive Calibration",
            "story-desc": "As passenger cars evolved with integrated cameras, traditional auto glass shops fell behind. We saw the safety threat of uncalibrated windshield cameras and built a specialized division equipped to calibrate any make or model directly on-site.",
            "story-ov-title": "Certified OEM Calibration Standard",
            "story-ov-desc": "Serving over 100 zip codes daily with precision tools.",

            // About Section 3: Team
            "team-subtitle": "Elite Technicians",
            "team-title": "Our Certified Specialists",
            "team-desc": "Meet the engineers who guarantee the precision alignment of your vehicle's safety features.",
            "tr-1": "Lead ADAS Calibration Specialist",
            "tr-2": "Chief Fleet Diagnostic Officer",
            "tr-3": "Mobile Dispatch Lead Coordinator",
            "td-1": "12 years of experience in automotive electronics and factory diagnostic calibrations.",
            "td-2": "Expert in multi-vehicle fleet sensor profiling and dynamic diagnostic scans.",
            "td-3": "Ensures calibration rigs are pre-programmed for the specific vehicle specs prior to dispatch.",

            // About Section 4: Tech
            "tech-subtitle": "Our Diagnostic Toolkit",
            "tech-title": "OEM-Grade Target Boards & Scanners",
            "tech-desc": "We make zero compromises on diagnostic equipment. Our calibration systems represent the gold standard of precision engineering, matching or exceeding dealership capacities.",

            // About Section 5: Core Values
            "val-subtitle": "Company Philosophy",
            "val-title": "The Foundation of Our Business",
            "val-desc": "Four core pillars that govern every service calibration dispatch we handle.",
            "val1-t": "Millimeter Accuracy",
            "val1-d": "We align sensors to strict physical parameters, ignoring quick fixes or calibration shortcuts.",
            "val2-t": "Road Safety First",
            "val2-d": "We verify system performance with post-diagnostic scans, releasing the car only when certified safe.",
            "val3-t": "Valued Time",
            "val3-d": "Our mobile labs come directly to you, saving you hours of waiting at a dealership lounge.",
            "val4-t": "Zero Extra Costs",
            "val4-d": "We manage billing approvals directly with your insurer, avoiding surprise out-of-pocket fees.",

            // About Section 6: Insurance
            "ins-subtitle": "Seamless Insurance Claims",
            "ins-title": "Accepted By All Major Insurance Providers",
            "ins-desc": "We work directly with claims adjusters to process your calibration invoice. Your safety systems are restored under comprehensive insurance coverage guidelines.",

            // Services Hero
            "serv-hero-subtitle": "Automotive Calibration Systems",
            "serv-hero-title": "Our Specialized ADAS Solutions",
            "serv-hero-desc": "We provide expert mobile static target layouts, dynamic alignment runs, and digital diagnostics scans for all modern passenger vehicle classes.",

            // Services Content Detail
            "det-1-b": "Precision Target Setup",
            "det-1-t": "Static ADAS Recalibration",
            "det-1-d": "Static calibration takes place in a highly controlled environment. Our technician sets up OEM-specific target boards at precise distances from the vehicle bumper, aligning them via laser coordinates. The vehicle's computer reads the targets, calibrating its camera offsets instantly.",
            "det-2-b": "On-Road Alignment Run",
            "det-2-t": "Dynamic ADAS Recalibration",
            "det-2-d": "Dynamic calibration requires driving the vehicle on structured roadways at specific speeds while hooked to a diagnostics scanner. The camera tracks road markings, barrier edges, and vehicle traffic patterns, automatically adjusting sensor positioning parameters over a 15 to 30-minute run.",
            "det-3-b": "One-Stop Solution",
            "det-3-t": "Windshield Replacement & Calibration",
            "det-3-d": "Replacing a cracked smart windshield without calibrating its camera is a major safety hazard. We manage the entire replacement and immediate sensor calibration in a single dispatch. Our tech fits premium glass and aligns the cameras in one visit, saving you multiple appointments.",
            "det-4-b": "Digital Safety Trail",
            "det-4-t": "Pre & Post Scan Diagnostic Reports",
            "det-4-d": "We generate verifiable digital proof of your safety systems' health. Before calibration, we scan for hidden Diagnostic Trouble Codes (DTCs). After alignment, we scan again to confirm all codes are resolved, providing a detailed PDF certificate for your insurance company records.",

            // Services Section 6: Fleet
            "fleet-subtitle": "Commercial Fleet Support",
            "fleet-title": "ADAS Management For Business Fleets",
            "fleet-desc": "Keep your delivery vans, rental cars, and company fleets safe on the road. We provide custom service agreements and immediate dispatch priorities for corporate vehicle operators.",
            "fleet-c1-t": "Vans & Delivery Fleets",
            "fleet-c1-d": "Rapid-response calibration packages to minimize fleet downtime and driver risk metrics.",
            "fleet-c2-t": "Rental & Service Car Management",
            "fleet-c2-d": "Pre-scheduled monthly alignments for rental and utility fleets, keeping safety systems verified.",
            "fleet-c3-t": "Custom corporate pricing",
            "fleet-c3-d": "Bulk service discounts and priority dispatch lanes for dedicated fleet managers.",
            "fleet-cta": "Contact Fleet Division",

            // Contact Hero
            "con-hero-subtitle": "Get In Touch",
            "con-hero-title": "Request Mobile Service Dispatch",
            "con-hero-desc": "Fill out our booking inquiry below to get a free estimate. Our scheduling team will confirm your mobile technician arrival details within minutes.",

            // Contact Section 2: Info
            "con-info-sub": "Direct Channels",
            "con-info-title": "Connect with ADAS Engineers",
            "con-info-desc": "Have questions about target settings, insurance billing, or calibration details? Our certified specialists are standing by to guide you through the process.",
            "cc-1-t": "Call Our Hotline",
            "cc-2-t": "Email Our Advisors",
            "cc-3-t": "Dispatch Operations Hours",

            // Contact Section 2: Form
            "cf-title": "Book A Calibration Technician",
            "cf-name": "Full Name",
            "cf-phone": "Phone Number",
            "cf-email": "Email Address",
            "cf-zip": "Service Zip Code",
            "cf-ins": "Insurance Carrier",
            "cf-msg": "Additional Vehicle Details / Special Requests",
            "cf-submit": "Submit Booking Inquiry",
            "cf-success-t": "Inquiry Submitted Successfully!",
            "cf-success-d": "A service dispatcher has queued your vehicle details and will call or text you shortly to lock in your booking window.",

            // Contact Section 3: Map
            "map-sub": "Dispatch Mapping",
            "map-title": "Calibration Centers & Mobile Dispatch Zone",
            "map-desc": "Check the visual mapping of our primary diagnostic facilities and the full boundaries of our daily mobile technician dispatch grid.",
            "map-cov-lbl": "60-Mile Radius Mobile Dispatch Guarantee Zone",

            // Contact Section 4: FAQ
            "faq-sub": "Common Queries",
            "faq-title": "Frequently Asked Questions",
            "faq-desc": "Find answers to the most common questions regarding windshield ADAS calibrations, pricing, and insurance approvals.",

            // Contact Section 5: Emergency
            "em-title": "Urgent Windshield Replacement Needed?",
            "em-desc": "Have a severely cracked windshield that poses an immediate safety risk? We provide emergency glass dispatch and target calibrations within 24 hours.",

            // Contact Section 6: Social
            "soc-subtitle": "Follow Our Deployments",
            "soc-title": "Stay Connected With Safety Teams",
            "soc-desc": "Follow our technicians across social networks as they deploy precision safety systems on high-performance vehicles daily.",

            // Footer
            "foot-desc": "Premium mobile auto glass replacement and precision Advanced Driver Assistance Systems (ADAS) sensor calibrations. Serving drivers nationwide with OEM safety certifications.",
            "foot-links-title": "Quick Navigation",
            "foot-contact-title": "Contact Dispatch"
        },
        ar: {
            // Navigation
            "nav-home": "الرئيسية",
            "nav-home1": "الرئيسية 1",
            "nav-home2": "الرئيسية 2",
            "nav-about": "من نحن",
            "nav-services": "الخدمات",
            "nav-contact": "اتصل بنا",

            // Home 1 Hero
            "h1-badge": "خبراء معايرة أنظمة ADAS المتنقلة",
            "h1-title": "معايرة دقيقة لسلامتك، تصلك <br><span class='gradient-text'>حتى عتبة دارك</span>",
            "h1-desc": "عند استبدال الزجاج الأمامي لسيارتك، يجب إعادة معايرة كاميرات السلامة. يقدم فنيونا المتنقلون المعتمدون خدمات معايرة بمستوى الشركة المصنعة مباشرة في منزلك أو مكتبك.",
            "cta-schedule": "حجز خدمة متنقلة",
            "cta-learn": "استكشف خدمات ADAS",
            "stat-oem": "مطابق لمعايير المصنع",
            "stat-time": "متوسط وقت الخدمة",
            "stat-cars": "سيارات تمت معايرتها",
            "tech-badge-title": "نظام المعايرة النشط",
            "tech-badge-desc": "محاذاة دقيقة للرادار والكاميرا",

            // Home 1 Section 2: Systems
            "s2-subtitle": "تخصصاتنا",
            "s2-title": "أنظمة ADAS التي نعايرها",
            "s2-desc": "نضمن محاذاة كل مستشعر ذكي وكاميرا في سيارتك بدقة متناهية تتوافق مع إعدادات المصنع الأصلية.",
            "s2-c1-title": "مساعد البقاء في المسار (LKA)",
            "s2-c1-desc": "يحافظ على محاذاة السيارة داخل علامات المسار. خطوة حاسمة بعد استبدال الزجاج لوجود الكاميرات خلف مرآة الرؤية الخلفية.",
            "s2-c2-title": "مثبت السرعة التكيفي (ACC)",
            "s2-c2-desc": "يحافظ على مسافة آمنة من السيارات الأمامية. تتم معايرته باستخدام عمليات اختبار ديناميكية متخصصة على الطريق.",
            "s2-c3-title": "مراقبة النقاط العمياء",
            "s2-c3-desc": "يستشعر السيارات في مناطقك غير المرئية. نعاير مستشعرات الرادار المدمجة في المرايا الجانبية والمصد الخلفي.",
            "s2-c4-title": "تحذير التصادم الأمامي",
            "s2-c4-desc": "يفعل الكبح الطارئ لمنع التصادم الأمامي. يتطلب دقة مطلقة في مطابقة أهداف المحاذاة.",
            "s2-c5-title": "رؤية محيطية 360 درجة",
            "s2-c5-desc": "يجمع لقطات كاميرات متعددة لعرض علوي كامل. يتطلب استخدام حصائر معايرة متعددة النقاط.",
            "s2-c6-title": "التعرف على إشارات المرور",
            "s2-c6-desc": "يقرأ حدود السرعة والعلامات التحذيرية. تتم محاذاته لتجنب قراءات السرعة الخاطئة.",

            // Home 1 Section 3: How it works
            "s3-subtitle": "سلامة مبسطة",
            "s3-title": "خطوات المعايرة المتنقلة لدينا",
            "s3-desc": "نوفر مختبراً متنقلاً مجهزاً بالكامل يصل لسيارتك، لإجراء عملية إعادة محاذاة شاملة ومتعددة المراحل.",
            "s3-step1-title": "الجدولة والمعلومات",
            "s3-step1-desc": "أدخل تفاصيل سيارتك إلكترونياً أو اتصل بنا. نتحقق من متطلبات الكاميرا بناءً على رقم الهيكل (VIN).",
            "s3-step2-title": "انطلاق الوحدة المتنقلة",
            "s3-step2-desc": "يصل فني معتمد في شاحنة خدمة مخصصة ومجهزة بألواح الاستهداف وأدوات التشخيص المتقدمة.",
            "s3-step3-title": "فحص التشخيص الأولي",
            "s3-step3-desc": "نتصل بمنفذ OBD-II لسيارتك، لقراءة أكواد الأعطال الحالية والتحقق من سلامة عمل الكاميرا.",
            "s3-step4-title": "المحاذاة الدقيقة",
            "s3-step4-desc": "تبعا لنوع وطراز سيارتك، نجري ضبطاً مادياً ثابتاً بالألواح (Static) أو محاذاة حركية على الطريق (Dynamic).",
            "s3-step5-title": "الفحص النهائي والتقرير",
            "s3-step5-desc": "نصدر تقريراً رقمياً مفصلاً يوضح نجاح عملية المعايرة ومطابقتها لمعايير السيارة.",
            "s3-step6-title": "جاهزة للقيادة الآمنة",
            "s3-step6-desc": "تصبح أنظمة السلامة معتمدة للعمل. نتولى الفوترة مع شركات التأمين مباشرة دون تكاليف إضافية.",

            // Home 1 Section 4: Why Us
            "why-subtitle": "لماذا تختار أوبتي شيلد؟",
            "why-title": "نضع المعايير الذهبية لمعايرة أنظمة السلامة",
            "why-desc": "صممت أنظمة ADAS لإنقاذ الأرواح، ولكن بشرط محاذاتها بدقة تامة. انحراف الكاميرا بدرجة واحدة فقط قد يعطل عمل النظام تماماً على الطرق السريعة.",
            "why-exp": "سنوات من الخبرة الفنية المشتركة",
            "why-b1-title": "فنيون معتمدون",
            "why-b1-desc": "جميع مهندسينا معتمدون من ASE و ADAS وحاصلون على تدريب مكثف على مختلف العلامات التجارية.",
            "why-b2-title": "راحة تامة في موقعك",
            "why-b2-desc": "لا حاجة لترك سيارتك لساعات طويلة في الوكالة. نحن نأتي إليك مباشرة.",
            "why-b3-title": "فواتير معتمدة للتأمين",
            "why-b3-desc": "نعمل مع كبرى شركات التأمين. معظم عمليات المعايرة مغطاة بالكامل دون اقتطاعات مالية.",
            "why-b4-title": "أجهزة الوكيل بسعر أفضل",
            "why-b4-desc": "نستخدم أدوات تشخيص مطابقة للوكلاء وبتكلفة أقل بكثير.",

            // Home 1 Section 5: Simulator
            "sim-subtitle": "عرض تفاعلي",
            "sim-title": "مخطط مستشعرات وكاميرات السيارة",
            "sim-desc": "انقر على مناطق المستشعرات المختلفة أدناه لمعرفة النظام المسؤول عنها ومتى يتوجب عليك معايرتها.",

            // Home 1 Section 6: Booking Form
            "book-badge": "احجز إلكترونياً",
            "book-title": "جاهز للمعايرة؟ <br>احصل على تسعيرة مجانية الآن",
            "book-desc": "خطوات الحجز لدينا سهلة وسريعة ومعتمدة من شركات التأمين. زودنا بتفاصيل سيارتك وموقعك لنتولى الباقي.",
            "bf-1": "فنيو ADAS معتمدون",
            "bf-2": "انطلاق الخدمة في نفس اليوم",
            "bf-3": "فوترة مباشرة للتأمين",
            "form-year": "السنة",
            "form-make": "الشركة المصنعة",
            "form-model": "الموديل",
            "form-service": "الخدمة المطلوبة",
            "opt-1": "استبدال الزجاج الأمامي والمعايرة",
            "opt-2": "معايرة نظام ADAS فقط",
            "opt-3": "فحص تشخيص OBD-II الأولي والنهائي",
            "form-submit": "تواصل معنا فوراً",
            "success-title": "تم استلام طلبك!",
            "success-desc": "سيتواصل معك أخصائي جدولة خدمات ADAS قريباً لتأكيد موعد وصول الخدمة المتنقلة.",

            // Home 2 Hero
            "h2-badge": "إدارة المعايرة المتنقلة",
            "h2-title": "أمان زجاج السيارات <br><span class='gradient-text-alt'>بمنظور جديد</span>",
            "h2-desc": "لا تخاطر بالقيادة بكاميرات سلامة غير محاذية. نقدم عمليات معايرة ثابتة وديناميكية بدقة مضمونة في منزلك أو مكان عملك.",
            "cta-who": "من نحن",
            "fl-card-title": "دقة بالمليمتر",
            "fl-card-desc": "استهداف موجه بالليزر",

            // Home 2 Section 2: Coverage Checker
            "cov-subtitle": "توفر وحدات الخدمة",
            "cov-title": "وحداتنا المتنقلة على أهبة الاستعداد",
            "cov-desc": "تتوزع سيارات الخدمة المجهزة للوصول إليك بسرعة. أدخل الرمز البريدي للتحقق من توفر الخدمة الفورية في منطقتك.",
            "cov-btn": "تحقق من الموقع",
            "loc-1": "تغطية كاملة للمناطق الحضرية",
            "loc-2": "وحدات دعم متنقلة للمناطق السكنية",
            "loc-3": "فترات وصول سريعة في نفس اليوم",
            "map-status": "١٤ وحدة خدمة نشطة اليوم",

            // Home 2 Section 3: Lookup
            "lookup-subtitle": "هل سيارتك مجهزة؟",
            "lookup-title": "أنظمة ADAS حسب علامة السيارة",
            "lookup-desc": "جميع السيارات الحديثة (منذ ٢٠١٦ وأحدث) مزودة بكاميرات سلامة أمامية. اختر العلامة التجارية لمعرفة اسم النظام الذي نعايره.",

            // Home 2 Section 4: Reviews
            "rev-subtitle": "شهادات السلامة",
            "rev-title": "ماذا يقول السائقون عن أوبتي شيلد",
            "rev-desc": "اقرأ مراجعات من عملاء حقيقيين تم استعادة وضبط ميزات الأمان لديهم إلى الدقة القصوى.",

            // Home 2 Section 5: Standards
            "std-subtitle": "معايير الامتثال",
            "std-title": "معايرات تشخيصية مطابقة لمعايير المصنع",
            "std-desc": "تُنفذ كل عملية معايرة بما يتوافق بدقة مع المبادئ التوجيهية للسلامة والشركات المصنعة للسيارات.",

            // Home 2 Section 6: Calculator
            "est-subtitle": "تسعيرة فورية",
            "est-title": "حاسبة تكلفة خدمة ADAS",
            "est-desc": "احسب التكلفة التقديرية بناءً على متطلبات الخدمة وخيارات التغطية التأمينية لديك.",
            "calc-serv": "نوع الخدمة",
            "calc-ins": "تغطية التأمين",
            "calc-md": "إجراء المعايرة",
            "calc-est-title": "التكلفة التقديرية",
            "calc-cta": "ثبت هذه التسعيرة",

            // About Hero
            "ab-hero-subtitle": "مهمتنا المؤسسية",
            "ab-hero-title": "نضمن سلامة الطرق، <br><span class='gradient-text'>كاميرا تلو الأخرى</span>",
            "ab-hero-desc": "تعرف على كيفية تحول أوبتي شيلد من متجر تقليدي لزجاج السيارات إلى الشركة الرائدة الأولى في تقنيات محاذاة السلامة المتنقلة ADAS.",

            // About Section 2: Story
            "story-subtitle": "رحلة أوبتي شيلد",
            "story-title": "من إصلاح الزجاج إلى معايرة السيارات الذكية",
            "story-desc": "مع تطور السيارات المدمجة بالكاميرات، تخلفت المتاجر التقليدية. لقد أدركنا خطر الكاميرات غير المحاذية وبنينا قسماً متخصصاً بالكامل لمعايرة أي طراز في موقع العميل.",
            "story-ov-title": "معايير معايرة معتمدة من المصنع",
            "story-ov-desc": "نخدم أكثر من ١٠٠ منطقة بريدية يومياً بأدوات دقيقة.",

            // About Section 3: Team
            "team-subtitle": "نخبة الفنيين",
            "team-title": "المتخصصون المعتمدون لدينا",
            "team-desc": "تعرف على المهندسين الذين يضمنون دقة محاذاة ميزات السلامة في مركبتك.",
            "tr-1": "كبير أخصائيي معايرة ADAS",
            "tr-2": "رئيس تشخيص الأساطيل",
            "tr-3": "منسق حركة الوحدات المتنقلة",
            "td-1": "١٢ عاماً من الخبرة في إلكترونيات السيارات ومعايرات تشخيص المصانع.",
            "td-2": "خبير في فحص وتشخيص أجهزة استشعار أساطيل المركبات المتعددة.",
            "td-3": "يضمن برمجة منصات المعايرة لتوافق تفاصيل المركبة قبل انطلاق الخدمة.",

            // About Section 4: Tech
            "tech-subtitle": "أدوات التشخيص لدينا",
            "tech-title": "ألواح وأجهزة تشخيص بمستوى الوكلاء",
            "tech-desc": "لا نتهاون أبداً في جودة معداتنا. تمثل أنظمة المعايرة لدينا المعيار الذهبي للهندسة الدقيقة التي تماثل قدرات الوكالات الرسمية أو تفوقها.",

            // About Section 5: Core Values
            "val-subtitle": "فلسفة الشركة",
            "val-title": "الأساس الذي نرتكز عليه",
            "val-desc": "أربعة أعمدة أساسية تحكم كل مهمة معايرة متنقلة ننفذها لعملائنا.",
            "val1-t": "دقة بالمليمتر",
            "val1-d": "نحاذي المستشعرات وفقاً لمعايير مادية صارمة، متجنبين الحلول السريعة أو غير الكاملة.",
            "val2-t": "السلامة أولاً",
            "val2-d": "نتحقق من أداء النظام بالفحص النهائي، ولا نسلم المركبة إلا بعد التأكد التام من سلامتها.",
            "val3-t": "تقدير الوقت",
            "val3-d": "مختبراتنا المتنقلة تأتيك مباشرة، لتوفر عليك عناء الانتظار لساعات في مراكز الخدمة.",
            "val4-t": "لا تكاليف مفاجئة",
            "val4-d": "ننسق الفواتير مباشرة مع شركة التأمين الخاصة بك لتجنيبك أي نفقات مفاجئة.",

            // About Section 6: Insurance
            "ins-subtitle": "مطالبات تأمين ميسرة",
            "ins-title": "مقبولون لدى جميع شركات التأمين الكبرى",
            "ins-desc": "نعمل مباشرة مع مسؤولي تسوية المطالبات لمعالجة فواتيرك بما يتوافق مع إرشادات التغطية الشاملة للتأمين.",

            // Services Hero
            "serv-hero-subtitle": "أنظمة معايرة السيارات",
            "serv-hero-title": "حلول ADAS المتخصصة لدينا",
            "serv-hero-desc": "نوفر ألواح محاذاة ثابتة، جولات معايرة ديناميكية على الطرق، وفحوصات تشخيصية رقمية لجميع فئات المركبات الحديثة.",

            // Services Content Detail
            "det-1-b": "ضبط الأهداف الدقيقة",
            "det-1-t": "إعادة المعايرة الثابتة (Static)",
            "det-1-d": "تتم المعايرة الثابتة في بيئة خاضعة للرقابة التامة. يقوم الفني بضبط ألواح الاستهداف على مسافات دقيقة من مصد السيارة باستخدام محاذاة الليزر. يقوم كمبيوتر السيارة بقراءة الألواح وتصحيح انحراف الكاميرا فوراً.",
            "det-2-b": "المحاذاة على الطريق",
            "det-2-t": "إعادة المعايرة الديناميكية (Dynamic)",
            "det-2-d": "تتطلب المعايرة الحركية قيادة السيارة على طرق مهيأة وبسرعات محددة أثناء الاتصال بجهاز التشخيص. تتتبع الكاميرا علامات الطريق وحواجز الحماية وحركة المرور، وتضبط المستشعرات تلقائياً خلال جولة تستغرق ١٥ إلى ٣٠ دقيقة.",
            "det-3-b": "حل متكامل في مكانك",
            "det-3-t": "استبدال الزجاج الأمامي والمعايرة معاً",
            "det-3-d": "يعد استبدال الزجاج الذكي التالف دون معايرة الكاميرا خطراً كبيراً على سلامتك. نتولى عملية الاستبدال والمعايرة الفورية معاً في زيارة واحدة يوفر عليك الوقت والجهد.",
            "det-4-b": "سجل السلامة الرقمي",
            "det-4-t": "تقارير الفحص والتشخيص الأولي والنهائي",
            "det-4-d": "نصدر إثباتاً رقمياً موثقاً لسلامة أنظمتك. نفحص السيارة قبل المعايرة للكشف عن أكواد الأعطال المخفية (DTCs)، ونعيد الفحص بعد الضبط لتأكيد سلامتها بالكامل، ونزودك بشهادة PDF لملفات التأمين.",

            // Services Section 6: Fleet
            "fleet-subtitle": "دعم الأساطيل التجارية",
            "fleet-title": "إدارة أنظمة ADAS لأساطيل الأعمال",
            "fleet-desc": "حافظ على سلامة شاحنات التوصيل وسيارات التأجير وأساطيل الشركات. نقدم اتفاقيات خدمة مخصصة وأولويات وصول لمركبات أساطيل الأعمال.",
            "fleet-c1-t": "شاحنات وأساطيل التوصيل",
            "fleet-c1-d": "حزم معايرة سريعة الاستجابة لتقليل فترات تعطل الأساطيل ومخاطر القيادة.",
            "fleet-c2-t": "إدارة سيارات التأجير والخدمات",
            "fleet-c2-d": "محاذاة دورية مجدولة لسيارات الأساطيل للتأكد المستمر من تفعيل أنظمة السلامة.",
            "fleet-c3-t": "أسعار مخصصة للشركات",
            "fleet-c3-d": "خصومات على الخدمات الكبيرة ومسارات حجز ذات أولوية لمدراء الأساطيل.",
            "fleet-cta": "تواصل مع قسم الأساطيل",

            // Contact Hero
            "con-hero-subtitle": "تواصل معنا",
            "con-hero-title": "طلب حجز وحدة الخدمة المتنقلة",
            "con-hero-desc": "املاً نموذج الحجز أدناه للحصول على تسعيرة مجانية. سيؤكد لك فريق الجدولة موعد وصول الفني المتنقل خلال دقائق.",

            // Contact Section 2: Info
            "con-info-sub": "قنوات الاتصال المباشرة",
            "con-info-title": "تحدث مع مهندسي ADAS",
            "con-info-desc": "لديك استفسارات حول إعدادات الأهداف أو مطالبات التأمين؟ خبراؤنا المعتمدون جاهزون لمساعدتك وإرشادك في كل الخطوات.",
            "cc-1-t": "اتصل بالخط الساخن",
            "cc-2-t": "راسل مستشارينا",
            "cc-3-t": "ساعات عمل موظفي حركة الخدمة",

            // Contact Section 2: Form
            "cf-title": "احجز فني معايرة لسيارتك",
            "cf-name": "الاسم الكامل",
            "cf-phone": "رقم الهاتف",
            "cf-email": "البريد الإلكتروني",
            "cf-zip": "الرمز البريدي للخدمة",
            "cf-ins": "شركة التأمين",
            "cf-msg": "تفاصيل إضافية عن السيارة / طلبات خاصة",
            "cf-submit": "أرسل طلب الحجز",
            "cf-success-t": "تم إرسال طلبك بنجاح!",
            "cf-success-d": "قام مسؤول الجدولة بوضع طلبك في قائمة الانتظار، وسيتصل بك أو يرسل رسالة نصية لتأكيد موعد الخدمة.",

            // Contact Section 3: Map
            "map-sub": "خارطة توزيع الوحدات",
            "map-title": "مراكز التشخيص ونطاق الخدمة المتنقلة",
            "map-desc": "تحقق من التوزيع الجغرافي لمرافق التشخيص الرئيسية والحدود الكاملة لشبكة حركة الفنيين المتنقلين.",
            "map-cov-lbl": "نطاق تغطية الخدمة المتنقلة المضمونة لمسافة ٦٠ ميلاً",

            // Contact Section 4: FAQ
            "faq-sub": "الأسئلة الشائعة",
            "faq-title": "الأسئلة الأكثر تكراراً",
            "faq-desc": "اعثر على الإجابات الوافية حول معايرة زجاج السيارات والأسعار والموافقات التأمينية.",

            // Contact Section 5: Emergency
            "em-title": "بحاجة لاستبدال عاجل للزجاج؟",
            "em-desc": "لديك تصدع شديد في الزجاج الأمامي يهدد سلامتك فوراً؟ نوفر خدمة استبدال عاجلة ومعايرة خلال ٢٤ ساعة.",

            // Contact Section 6: Social
            "soc-subtitle": "تابع عمليات انتشارنا",
            "soc-title": "كن على اتصال مع فرق السلامة",
            "soc-desc": "تابع فنيينا على وسائل التواصل الاجتماعي أثناء قيامهم بنشر وضبط أنظمة السلامة للمركبات يومياً.",

            // Footer
            "foot-desc": "خدمات متنقلة متميزة لاستبدال زجاج السيارات ومعايرة مستشعرات وكاميرات ADAS بدقة متناهية وبشهادات سلامة مطابقة لمواصفات المصنع.",
            "foot-links-title": "روابط سريعة",
            "foot-contact-title": "قسم الجدولة والحركة"
        }
    };

    let currentLang = "en";

    function updateLanguage(lang) {
        currentLang = lang;
        const dict = translations[lang];
        
        // Update document dir and lang attributes
        document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
        document.documentElement.setAttribute("lang", lang);
        
        // Update LTR text labels on toggle buttons
        const labelText = lang === "en" ? "LTR" : "RTL";
        const btnLabels = document.querySelectorAll("#rtl-toggle .toggle-label");
        btnLabels.forEach(lbl => lbl.textContent = labelText);
        
        const mobileToggleText = document.querySelector("#rtl-toggle-mobile .dir-text");
        if (mobileToggleText) {
            mobileToggleText.textContent = lang === "ar" ? "التحويل إلى LTR" : "Switch to RTL";
        }

        // Translate all elements with data-i18n attribute
        const elements = document.querySelectorAll("[data-i18n]");
        elements.forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (dict[key]) {
                // If it contains tags (like br or span), set innerHTML
                if (dict[key].includes("<") && dict[key].includes(">")) {
                    el.innerHTML = dict[key];
                } else {
                    el.textContent = dict[key];
                }
            }
        });

        // Translate forms placeholders
        updateFormPlaceholders(lang);
    }

    function updateFormPlaceholders(lang) {
        const placeholders = {
            en: {
                "h1-year": "e.g. 2022",
                "h1-make": "e.g. Toyota",
                "h1-model": "e.g. RAV4",
                "zip-input": "Enter Zip Code (e.g. 90210)",
                "c-name": "John Doe",
                "c-phone": "(555) 000-0000",
                "c-email": "john@example.com",
                "c-year": "e.g. 2021",
                "c-make": "e.g. Nissan",
                "c-model": "e.g. Rogue",
                "c-zip": "e.g. 90210",
                "c-insurance": "e.g. State Farm, Geico, or Cash Pay",
                "c-message": "e.g. Windshield is being replaced on Tuesday morning..."
            },
            ar: {
                "h1-year": "مثال: ٢٠٢٢",
                "h1-make": "مثال: تويوتا",
                "h1-model": "مثال: راف٤",
                "zip-input": "أدخل الرمز البريدي (مثال: 90210)",
                "c-name": "محمد أحمد",
                "c-phone": "0500000000",
                "c-email": "mohammed@example.com",
                "c-year": "مثال: ٢٠٢١",
                "c-make": "مثال: نيسان",
                "c-model": "مثال: باترول",
                "c-zip": "مثال: 90210",
                "c-insurance": "مثال: تأمين التعاونية، ملاذ، أو دفع نقدي",
                "c-message": "مثال: سيتم استبدال الزجاج الأمامي صباح يوم الثلاثاء..."
            }
        };

        const currentPlaceholders = placeholders[lang];
        for (const id in currentPlaceholders) {
            const inputEl = document.getElementById(id);
            if (inputEl) {
                inputEl.setAttribute("placeholder", currentPlaceholders[id]);
            }
        }
    }

    function toggleTextDirection() {
        const htmlEl = document.documentElement;
        const currentDir = htmlEl.getAttribute("dir") || "ltr";
        const newDir = currentDir === "ltr" ? "rtl" : "ltr";
        
        htmlEl.setAttribute("dir", newDir);
        
        // Update LTR text labels on toggle buttons
        const labelText = newDir === "ltr" ? "LTR" : "RTL";
        const btnLabels = document.querySelectorAll("#rtl-toggle .toggle-label, #rtl-toggle-mobile .toggle-label");
        btnLabels.forEach(lbl => lbl.textContent = labelText);
    }

    // Toggle Text Direction Event Listeners
    const rtlToggleBtn = document.getElementById("rtl-toggle");
    if (rtlToggleBtn) {
        rtlToggleBtn.addEventListener("click", () => {
            toggleTextDirection();
        });
    }

    const rtlToggleMobile = document.getElementById("rtl-toggle-mobile");
    if (rtlToggleMobile) {
        rtlToggleMobile.addEventListener("click", () => {
            toggleTextDirection();
            closeMobileMenu();
        });
    }

    // -------------------------------------------------------------
    // 2. Single Page App Navigation Router
    // -------------------------------------------------------------
    const navItems = document.querySelectorAll(".nav-link[data-view], .dropdown-item[data-view], .mobile-nav-link[data-view], .btn-view-trigger[data-target-view]");
    const pageViews = document.querySelectorAll(".page-view");

    function navigateToView(viewId) {
        // Hide all views
        pageViews.forEach(view => {
            view.classList.remove("active");
        });

        // Show targets
        const targetView = document.getElementById(`view-${viewId}`);
        if (targetView) {
            targetView.classList.add("active");
            window.scrollTo({ top: 0, behavior: "smooth" });

            // Initialize or update Leaflet map when contact view is loaded
            if (viewId === "contact") {
                setTimeout(() => {
                    initLeafletMap();
                    if (map) {
                        map.invalidateSize();
                    }
                }, 100);
            }
        }

        // Update active class state on header nav items
        const menuItems = document.querySelectorAll(".nav-item");
        menuItems.forEach(item => item.classList.remove("active"));

        const triggerLinks = document.querySelectorAll(`.nav-link[data-view="${viewId}"], .dropdown-item[data-view="${viewId}"]`);
        triggerLinks.forEach(link => {
            const parentItem = link.closest(".nav-item");
            if (parentItem) {
                parentItem.classList.add("active");
            }
        });

        // If sub-pages of home (home1, home2), mark parent "Home" dropdown as active
        if (viewId === "home1" || viewId === "home2") {
            const homeDropdown = document.getElementById("home-nav-link").closest(".nav-item");
            if (homeDropdown) {
                homeDropdown.classList.add("active");
            }
        }
    }

    // Route event listeners
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const viewId = item.getAttribute("data-view") || item.getAttribute("data-target-view");
            if (viewId) {
                navigateToView(viewId);
                closeMobileMenu();
            }
        });
    });

    // Logo click defaults to home1
    const logoLink = document.getElementById("header-logo");
    if (logoLink) {
        logoLink.addEventListener("click", (e) => {
            e.preventDefault();
            navigateToView("home1");
        });
    }

    // -------------------------------------------------------------
    // 3. Mobile Navigation Menu Sidebar
    // -------------------------------------------------------------
    const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
    const closeMobileMenuBtn = document.getElementById("close-mobile-menu");
    const mobileSidebar = document.getElementById("mobile-sidebar");
    const mobileOverlay = document.getElementById("mobile-overlay");

    function openMobileMenu() {
        mobileSidebar.classList.add("active");
        mobileOverlay.classList.add("active");
    }

    function closeMobileMenu() {
        mobileSidebar.classList.remove("active");
        mobileOverlay.classList.remove("active");
    }

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener("click", openMobileMenu);
    }
    if (closeMobileMenuBtn) {
        closeMobileMenuBtn.addEventListener("click", closeMobileMenu);
    }
    if (mobileOverlay) {
        mobileOverlay.addEventListener("click", closeMobileMenu);
    }

    // Mobile nav dropdown expander
    const mobileDropdownHeader = document.querySelector(".mobile-dropdown-header");
    const mobileDropdownSub = document.querySelector(".mobile-dropdown-sub");
    if (mobileDropdownHeader && mobileDropdownSub) {
        mobileDropdownHeader.addEventListener("click", () => {
            mobileDropdownHeader.classList.toggle("open");
            mobileDropdownSub.classList.toggle("open");
        });
    }

    // -------------------------------------------------------------
    // 4. Dark/Light Theme Switching
    // -------------------------------------------------------------
    const themeToggleBtn = document.getElementById("theme-toggle");
    const themeToggleMobile = document.getElementById("theme-toggle-mobile");
    const bodyEl = document.body;

    // Load initial theme choice
    const savedTheme = localStorage.getItem("theme") || "dark";
    if (savedTheme === "light") {
        bodyEl.classList.remove("dark-theme");
        bodyEl.classList.add("light-theme");
    }

    function toggleTheme() {
        if (bodyEl.classList.contains("dark-theme")) {
            bodyEl.classList.remove("dark-theme");
            bodyEl.classList.add("light-theme");
            localStorage.setItem("theme", "light");
        } else {
            bodyEl.classList.remove("light-theme");
            bodyEl.classList.add("dark-theme");
            localStorage.setItem("theme", "dark");
        }
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", toggleTheme);
    }
    if (themeToggleMobile) {
        themeToggleMobile.addEventListener("click", () => {
            toggleTheme();
            closeMobileMenu();
        });
    }

    // -------------------------------------------------------------
    // 5. Interactive Sensor Simulator Widget
    // -------------------------------------------------------------
    const hotspots = document.querySelectorAll(".sensor-hotspot");
    const infoCards = document.querySelectorAll(".sensor-info-card");

    hotspots.forEach(hotspot => {
        hotspot.addEventListener("click", () => {
            const sensor = hotspot.getAttribute("data-sensor");
            
            // Toggle active class on hotspots
            hotspots.forEach(h => h.classList.remove("active"));
            hotspot.classList.add("active");

            // Toggle active card
            infoCards.forEach(card => {
                card.classList.add("hidden");
            });

            const targetCard = document.getElementById(`sensor-card-${sensor}`);
            if (targetCard) {
                targetCard.classList.remove("hidden");
            }
        });
    });

    // -------------------------------------------------------------
    // 6. ADAS Vehicle Brand Lookup Filter
    // -------------------------------------------------------------
    const brandTabs = document.querySelectorAll(".brand-tab");
    const brandTitle = document.getElementById("brand-title");
    const brandDesc = document.getElementById("brand-desc");
    const brandImg = document.getElementById("brand-img");

    const brandDatabase = {
        toyota: {
            title: "Toyota Safety Sense (TSS)",
            desc: "Toyota models utilize TSS (including TSS-P, TSS 2.0, 2.5, and 3.0) which relies on a monocular camera mounted behind the windshield and a millimeter-wave radar behind the front emblem. Calibration is mandatory whenever the windshield is replaced or if the vehicle undergoes height adjustments.",
            img: "./w7.jpg",
            features: ["Lane Departure Alert", "Dynamic Cruise Control", "Pre-Collision Mitigation"]
        },
        honda: {
            title: "Honda Sensing®",
            desc: "Honda vehicles rely on a camera mounted behind the rearview mirror paired with radar units. Honda Sensing controls Collision Mitigation Braking, Road Departure Mitigation, and Lane Keeping Assist. Precise alignment of targets is essential, especially for static target setups.",
            img: "./w3.webp",
            features: ["Road Departure Mitigation", "Lane Keeping Assist", "Collision Mitigation Braking"]
        },
        ford: {
            title: "Ford Co-Pilot360™",
            desc: "Ford vehicles utilize a combination of camera, radar, and sonar safety configurations. Calibrations are often dynamic, requiring road runs with diagnostic systems connected to map lanes. Windshield replacements require immediate calibration to keep safety features running.",
            img: "./w4.jpg",
            features: ["Evasive Steering Assist", "Lane-Keeping System", "Pre-Collision Assist"]
        },
        gm: {
            title: "General Motors Safety Alert",
            desc: "GM systems (Chevrolet, Buick, GMC, Cadillac) use cameras behind the windshield to trigger warning vibrations in safety alert seats, Lane Keep Assist, and Forward Collision Warning. Calibrations may be static or dynamic depending on vehicle size and specifications.",
            img: "./w5.webp",
            features: ["Safety Alert Seat", "Lane Keep Assist", "Forward Collision Alert"]
        },
        subaru: {
            title: "Subaru EyeSight® Driver Assist",
            desc: "Subaru's unique EyeSight system employs dual stereoscopic cameras mounted on either side of the rearview mirror. Because the system relies on physical stereo vision, replacement windshield glass must match exact OEM specifications, followed by meticulous calibration targeting.",
            img: "./w6.webp",
            features: ["Stereoscopic Dual Cameras", "Pre-Collision Braking", "Lane Keep Assist"]
        },
        euro: {
            title: "German Luxury Safety Suites",
            desc: "BMW, Audi, and Mercedes vehicles integrate complex, multi-point ADAS suites with thermal night vision cameras, lidar scanners, and long-range radar. Static target calibrations require specialty mats and absolute laser-aligned targeting setups in flat garages.",
            img: "./w10.webp",
            features: ["Multi-Camera Panoramic Stitches", "Lidar and Night Vision Systems", "Active Cruise Stop & Go"]
        }
    };

    brandTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            const brand = tab.getAttribute("data-brand");
            
            // Toggle active tab
            brandTabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");

            // Update brand content card
            const data = brandDatabase[brand];
            if (data) {
                brandTitle.textContent = data.title;
                brandDesc.textContent = data.desc;
                brandImg.src = data.img;
                brandImg.alt = data.title;
                
                // Redraw technical tags
                const tagsWrapper = document.querySelector(".brand-tech-features");
                if (tagsWrapper) {
                    tagsWrapper.innerHTML = "";
                    data.features.forEach(feat => {
                        const tag = document.createElement("span");
                        tag.className = "tech-tag";
                        tag.innerHTML = `<i class="fa-solid fa-circle-check"></i> ${feat}`;
                        tagsWrapper.appendChild(tag);
                    });
                }
            }
        });
    });

    // -------------------------------------------------------------
    // 7. Accordions (Home 2 Compliance)
    // -------------------------------------------------------------
    const accordionHeaders = document.querySelectorAll(".acc-header");
    accordionHeaders.forEach(header => {
        header.addEventListener("click", () => {
            const item = header.closest(".acc-item");
            const isOpen = item.classList.contains("open");
            
            // Close all items in the accordion
            const parent = header.closest(".detailed-accordion");
            const allItems = parent.querySelectorAll(".acc-item");
            allItems.forEach(i => i.classList.remove("open"));

            // Toggle item state
            if (!isOpen) {
                item.classList.add("open");
            }
        });
    });

    // -------------------------------------------------------------
    // 8. FAQ Accordions (Contact Page)
    // -------------------------------------------------------------
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach(item => {
        const question = item.querySelector(".faq-question");
        question.addEventListener("click", () => {
            const isOpen = item.classList.contains("open");
            
            faqItems.forEach(i => i.classList.remove("open"));
            
            if (!isOpen) {
                item.classList.add("open");
            }
        });
    });

    // -------------------------------------------------------------
    // 9. ADAS Service Quote Estimator (Home 2 Cost Calculator)
    // -------------------------------------------------------------
    const calcService = document.getElementById("calc-service");
    const calcInsurance = document.getElementById("calc-insurance");
    const calcModes = document.querySelectorAll('input[name="calc-mode"]');
    const calculatedPriceSpan = document.getElementById("calculated-price");
    const priceDisclaimer = document.getElementById("price-disclaimer");

    function calculateEstimate() {
        if (!calcService || !calcInsurance || !calculatedPriceSpan) return;

        const basePrice = parseFloat(calcService.options[calcService.selectedIndex].getAttribute("data-price"));
        const insDiscount = parseFloat(calcInsurance.options[calcInsurance.selectedIndex].getAttribute("data-discount"));
        
        let procedureFee = 0;
        calcModes.forEach(mode => {
            if (mode.checked && mode.value === "dynamic") {
                procedureFee = 50; // extra fee for road test dynamic run
            }
        });

        const totalCost = basePrice + procedureFee;
        const outOfPocket = totalCost - (totalCost * insDiscount);
        
        // Update price text
        calculatedPriceSpan.textContent = Math.round(outOfPocket);

        // Update warning text based on selection
        let note = "";
        if (insDiscount === 1.0) {
            note = currentLang === "en" 
                ? "Your comprehensive auto insurance is expected to cover 100% of this cost. Deductible: $0."
                : "من المتوقع أن يغطي تأمينك الشامل ١٠٠٪ من هذه التكلفة. مبلغ التحمل: ٠ ريال.";
        } else if (insDiscount === 0.5) {
            note = currentLang === "en"
                ? `Insurance covers 50% of the cost. You pay $${Math.round(outOfPocket)} out of pocket.`
                : `يغطي التأمين ٥٠٪ من التكلفة. ستدفع ${Math.round(outOfPocket)} ريال كحصة تحمل.`;
        } else {
            note = currentLang === "en"
                ? "Self-pay quote. Cash discounts may apply if booked within 24 hours."
                : "سعر الدفع النقدي. قد تطبق خصومات إضافية عند الحجز خلال ٢٤ ساعة.";
        }
        priceDisclaimer.textContent = note;
    }

    if (calcService) calcService.addEventListener("change", calculateEstimate);
    if (calcInsurance) calcInsurance.addEventListener("change", calculateEstimate);
    calcModes.forEach(mode => {
        mode.addEventListener("change", calculateEstimate);
    });
    
    // Initial cost calculation
    calculateEstimate();

    // -------------------------------------------------------------
    // 10. Area ZIP Dispatch Checker
    // -------------------------------------------------------------
    const zipInput = document.getElementById("zip-input");
    const checkZipBtn = document.getElementById("check-zip-btn");
    const zipResult = document.getElementById("zip-result");

    if (checkZipBtn && zipInput && zipResult) {
        checkZipBtn.addEventListener("click", () => {
            const val = zipInput.value.trim();
            if (!val) {
                zipResult.className = "zip-status-msg error";
                zipResult.textContent = currentLang === "en" ? "Please enter a valid zip code." : "يرجى إدخال رمز بريدي صالح.";
                return;
            }

            // Simple validation: if starts with 9, 1, or 3, service is online
            const firstDigit = val.charAt(0);
            if (["1", "2", "3", "9"].includes(firstDigit) && val.length >= 5) {
                zipResult.className = "zip-status-msg success";
                zipResult.textContent = currentLang === "en" 
                    ? `✓ Mobile Dispatch Available! Unit #${Math.floor(Math.random() * 5) + 12} can arrive today.` 
                    : `✓ خدمة النقل متوفرة! وحدة رقم #${Math.floor(Math.random() * 5) + 12} قادرة على الوصول اليوم.`;
            } else {
                zipResult.className = "zip-status-msg error";
                zipResult.textContent = currentLang === "en"
                    ? "✗ Area pending. Call 1-800-555-ADAS to request priority dispatch."
                    : "✗ المنطقة غير مغطاة حالياً. اتصل بالرقم الساخن لطلب خدمة استثنائية.";
            }
        });
    }

    // -------------------------------------------------------------
    // 11. Form Submissions Simulation
    // -------------------------------------------------------------
    const quickFormH1 = document.getElementById("quick-form-h1");
    const successMsgH1 = document.getElementById("h1-success");
    if (quickFormH1 && successMsgH1) {
        quickFormH1.addEventListener("submit", (e) => {
            e.preventDefault();
            quickFormH1.classList.add("hidden");
            successMsgH1.classList.remove("hidden");
        });
    }

    const detailedForm = document.getElementById("detailed-booking-form");
    const successMsgDetailed = document.getElementById("contact-success");
    if (detailedForm && successMsgDetailed) {
        detailedForm.addEventListener("submit", (e) => {
            e.preventDefault();
            detailedForm.classList.add("hidden");
            successMsgDetailed.classList.remove("hidden");
        });
    }

    // -------------------------------------------------------------
    // 12. Intersection Observer for Scroll Animations
    // -------------------------------------------------------------
    const animateElements = document.querySelectorAll(".section-animate");
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
                observer.unobserve(entry.target); // trigger animation only once
            }
        });
    }, observerOptions);

    animateElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // -------------------------------------------------------------
    // 13. Leaflet Map Initialization logic
    // -------------------------------------------------------------
    let map = null;

    function initLeafletMap() {
        const mapContainer = document.getElementById('map-element');
        if (!mapContainer || map) return;

        // Initialize map centered on LA area
        map = L.map('map-element', {
            center: [34.0522, -118.2437],
            zoom: 10,
            zoomControl: true,
            scrollWheelZoom: false
        });

        // Add CartoDB Dark Matter tile layer for premium dark themed vector maps
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 20
        }).addTo(map);

        // Custom red/cyan pulsing markers for Leaflet using CSS DivIcon class overrides
        const hqIcon = L.divIcon({
            className: 'custom-hq-icon',
            html: '<div class="map-hq-pin-leaflet"><i class="fa-solid fa-crosshairs"></i><div class="pin-ripple-leaflet"></div></div>',
            iconSize: [40, 40],
            iconAnchor: [20, 20],
            popupAnchor: [0, -10]
        });

        const unitIcon = L.divIcon({
            className: 'custom-unit-icon',
            html: '<div class="map-unit-marker-leaflet"><i class="fa-solid fa-truck-ramp-box"></i><span class="pulse-marker-leaflet"></span></div>',
            iconSize: [36, 36],
            iconAnchor: [18, 18],
            popupAnchor: [0, -10]
        });

        // HQ Marker
        L.marker([34.0522, -118.2437], { icon: hqIcon })
            .addTo(map)
            .bindPopup("<b>OptiShield Main Diagnostics Hub</b><br>State-of-the-art static calibration bays and diagnostic laboratory.")
            .openPopup();

        // Mobile Unit Markers
        L.marker([34.1422, -118.1437], { icon: unitIcon })
            .addTo(map)
            .bindPopup("<b>Mobile Dispatch Unit #3</b><br>Status: Calibrating active windshield camera near Pasadena.");

        L.marker([33.9522, -118.3937], { icon: unitIcon })
            .addTo(map)
            .bindPopup("<b>Mobile Dispatch Unit #8</b><br>Status: En-route to next calibration site near El Segundo.");

        L.marker([34.0922, -118.2937], { icon: unitIcon })
            .addTo(map)
            .bindPopup("<b>Mobile Dispatch Unit #2</b><br>Status: Standby coverage in Hollywood.");

        // 60-Mile Radius Service Circle
        L.circle([34.0522, -118.2437], {
            color: '#00b4d8',
            fillColor: '#00b4d8',
            fillOpacity: 0.1,
            weight: 2,
            dashArray: '5, 10',
            radius: 96560 // 60 miles in meters
        }).addTo(map);
    }

    // -------------------------------------------------------------
    // 14. Initial load default state
    // -------------------------------------------------------------
    // Set English language default values
    updateLanguage("en");
});
