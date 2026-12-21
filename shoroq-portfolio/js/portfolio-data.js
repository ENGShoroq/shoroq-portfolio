// ============================================================================
// ⭐ SHOROQ HAMADA — PORTFOLIO CONTENT & DATA CONFIGURATION
// ============================================================================
// How to update your portfolio in VS Code:
// 1. Everything on your website (Personal Info, Links, Skills, Experience,
//    Projects, Case Studies, and Certificates) is stored in this single file.
// 2. Both English (`en`) and Arabic (`ar`) texts are side-by-side so you can
//    edit both languages easily.
// 3. To add an image:
//    - Put your personal photo in:      ./images/profile/my-photo.jpg
//    - Put project images in:           ./images/projects/
//    - Put certificate images in:       ./images/certificates/
//    Then write the relative path (e.g. "./images/projects/farah-cover.png")
//    in the `coverImage`, `screenshots`, or `certificateImage` field below!
// ============================================================================

const PORTFOLIO_DATA = {
  // --------------------------------------------------------------------------
  // 1. PERSONAL PROFILE & CONTACT LINKS
  // --------------------------------------------------------------------------
  profile: {
    logoInitials: ".SH",
    // Add your personal photo path here (e.g. "./images/profile/my-photo.jpg")
    // Leave as "" to display the clean editorial monogram arch.
    profileImage: "images/shoroq.png",
    email: "engshoroq20@gmail.com",
    // Add your real profile URLs below (must start with https://).
    // Any link left as "" is automatically hidden so no broken links appear.
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/shoroq-hamad-taffesh-35281634b",
      github: "https://github.com/ENGShoroq",
      behance: "https://www.behance.net/shoroqhamad",
      gmail: "engshoroq20@gmail.com"
    },
    en: {
      greeting: "HELLO, I'M SHOROQ",
      firstName: "Shoroq",
      lastName: "Taffesh",
      roleLine: "UI/UX Designer | Flutter Developer | Fourth-Year Software Engineering Student",
      heroBio:
        "I design intuitive digital products in Figma and build responsive cross-platform mobile applications in Flutter — combining software engineering architecture with human-centered design and modern AI workflows.",
      archCaption: "UI/UX Designer & Flutter Developer",
      aboutEyebrow: "ABOUT ME",
      aboutHeading: "Designing with an engineer's mind.",
      aboutParagraphs: [
        "I'm a fourth-year Software Engineering student at Al-Azhar University, Gaza, drawn to the intersection between how a digital product looks and how it is engineered under the hood.",
        "I craft user flows, wireframes, and scalable design systems in Figma, then bring them to life in Flutter using clean architecture, BLoC/Cubit state management, and RESTful APIs — while actively integrating AI tools like Claude API and LangChain into modern workflows."
      ],
      highlights: [
        { label: "STUDYING", value: "B.Sc. Software Engineering" },
        { label: "BASED IN", value: "Gaza, Palestine" },
        { label: "CORE FOCUS", value: "UI/UX, Flutter & AI" }
      ]
    },
    ar: {
      greeting: "مرحباً، أنا شروق",
      firstName: "شروق",
      lastName: "طافش",
      roleLine: "مصممة UI/UX | مطورة تطبيقات Flutter | طالبة هندسة برمجيات (سنة رابعة)",
      heroBio:
        "أصمّم تجارب رقمية سلسة وواجهات مستخدم متكاملة في Figma، وأبني تطبيقات موبايل متعددة المنصات باستخدام Flutter — بدمج أسس هندسة البرمجيات مع التفكير التصميمي وتقنيات الذكاء الاصطناعي الحديثة.",
      archCaption: "مصممة UI/UX ومطورة Flutter",
      aboutEyebrow: "نبذة عني",
      aboutHeading: "أصمّم بعقلية مهندسة.",
      aboutParagraphs: [
        "أنا طالبة في السنة الرابعة بقسم هندسة البرمجيات في جامعة الأزهر بغزة، شغوفة بالمساحة التي تجمع بين جمال تصميم المنتج ودقة بنائه البرمجي.",
        "أصمّم مسارات المستخدم وأنظمة التصميم (Design Systems) في Figma، ثم أحوّلها إلى تطبيقات فعلية باستخدام Flutter وDart بنمط BLoC/Cubit وربط الواجهات البرمجية (REST APIs)، مع اهتمامي المستمر بتوظيف أدوات الذكاء الاصطناعي ."
      ],
      highlights: [
        { label: "التخصص الجامعي", value: "بكالوريوس هندسة البرمجيات" },
        { label: "المكان", value: "غزة، فلسطين" },
        { label: "مجال التركيز", value: "UI/UX و Flutter والذكاء الاصطناعي" }
      ]
    }
  },

  // --------------------------------------------------------------------------
  // 2. TWO CRAFTS (SERVICES)
  // --------------------------------------------------------------------------
  crafts: [
    {
      id: "UI/UX",
      filterKey: "UI/UX",
      theme: "pink",
      en: {
        number: "CRAFT 01",
        title: "UI/UX Design",
        description:
          "User research, information architecture, wireframing, interactive prototyping, and reusable design systems in Figma ready for developer handoff.",
        linkText: "Explore UI/UX projects →"
      },
      ar: {
        number: "المجال 01",
        title: "تصميم تجربة وواجهة المستخدم (UI/UX)",
        description:
          "أبحاث المستخدم، وهيكلة المعلومات، والمخططات الأولية (Wireframes)، والنماذج التفاعلية، وبناء أنظمة تصميم متكاملة في Figma جاهزة للتنفيذ البرمجي.",
        linkText: "استكشف مشاريع UI/UX ←"
      }
    },
    {
      id: "flutter",
      filterKey: "flutter",
      theme: "lavender",
      en: {
        number: "CRAFT 02",
        title: "Flutter Development",
        description:
          "Pixel-accurate, responsive Android and iOS applications engineered with Flutter, Dart, BLoC/Cubit state management, and clean REST API integration.",
        linkText: "Explore Flutter apps →"
      },
      ar: {
        number: "المجال 02",
        title: "تطوير تطبيقات الموبايل (Flutter)",
        description:
          "بناء تطبيقات أندرويد وiOS متجاوبة وعالية الأداء باستخدام Flutter وDart مع إدارة الحالة عبر BLoC/Cubit وربط متقن مع الخوادم (REST APIs).",
        linkText: "استكشف تطبيقات Flutter ←"
      }
    }
  ],

  // --------------------------------------------------------------------------
  // 3. FEATURED PROJECTS & DEDICATED CASE STUDIES
  // --------------------------------------------------------------------------
  // HOW TO ADD A NEW PROJECT:
  // Copy one of the project objects below, paste it into the `projects` array,
  // give it a unique `id`, and update its `coverImage`, `screenshots`, links,
  // and `en` / `ar` details.
  // --------------------------------------------------------------------------
  projects: [
    {
      id: "farah",
      filterCategory: "flutter",
      hasUiUx: false,
      hasFlutter: true,
      theme: "lavender",
      mockupVariant: "right-high",
      // Replace "" with your image path, e.g. "./images/projects/farah-cover.png"
      coverImage: "images/farah.jpg",
      // Add additional project screenshots here (clicking any screenshot opens the Lightbox!)
      screenshots: [
        {
          image: "images/1f.jpg",

          captionEn: "Home & Wedding Categories Discovery Screen",
          captionAr: "الشاشة الرئيسية واستكشاف أقسام ومستلزمات الأفراح"
        },
        {
          image: "images/2f.jpg",
          captionEn: "Booking Details & Available Time Slot Selection",
          captionAr: " تفاصيل الحجز واختيار المواعيد المتاحة "
        },
        {
          image: "images/3f.jpg",
          captionEn: "Service Details & Customer Reviews",
          captionAr: "تفاصيل الخدمة و اراء العملاء"
        }
      ],
      tools: ["Flutter", "Dart", "BLoC / Cubit", "Dio REST API", "Git & GitHub"],
      githubUrl: "https://github.com/shoroq-hamada",
      liveUrl: "",
      en: {
        category: "CASE STUDY & FLUTTER APP",
        title: "Farah",
        shortDescription:
          "An e-commerce marketplace and booking mobile app connecting couples and families in Gaza with wedding and celebration service providers.",
        role: "Flutter Developer – Developed the Client Side.",
        duration: "2026 • Team Graduation & Product Project",
        overview:
          "Farah is a specialized mobile marketplace designed to simplify wedding and event planning in Gaza. It connects families with venues, photographers, catering, and gift suppliers through a warm, trustworthy bilingual interface.",
        process: [
          {
            step: "01. Research & Architecture",
            detail: "Mapped out customer booking journeys and structured backend schema requirements for multi-vendor catalogs and package comparisons."
          },
          {
            step: "02. Flutter & Cubit Implementation",
            detail: "Engineered the mobile frontend using Flutter and Dart with BLoC/Cubit state management (`VendorDetailsCubit`), `ServiceModel` repositories, and `DioClient` REST API integration."
          }
        ]
      },
      ar: {
        category: " تطبيق Flutter",
        title: "Farah (فرح)",
        shortDescription:
          "منصة وتطبيق موبايل للتجارة الإلكترونية وحجز خدمات ومستلزمات الأفراح والمناسبات والهدايا في غزة.",
        role: " مطورة Flutter - طورت جزء العميل",
        duration: "2026 • مشروع تطوير منتج متكامل",
        overview:
          "تطبيق «فرح» هو سوق رقمي متكامل يهدف إلى تسهيل تخطيط وحجز خدمات الأفراح والمناسبات في غزة، حيث يربط العائلات بمزودي الخدمات وصالات الأفراح ومتاجر الهدايا عبر تجربة مستخدم عربية سلسة وموثوقة.",
        process: [
          {
            step: "01. البحث وهيكلة تجربة المستخدم",
            detail: "دراسة احتياجات المستخدمين وبناء هيكلة البيانات (Schema) ومسارات البحث والمقارنة والحجز بين مزودي الخدمات."
          },

          {
            step: "02. البرمجة باستخدام Flutter و BLoC/Cubit",
            detail: "تطوير التطبيق بهيكلية نظيفة باستخدام Flutter وDart وإدارة الحالة عبر `flutter_bloc` (`VendorDetailsCubit`) وربط الـ API عبر مكتبة `Dio`."
          }
        ]
      }
    },
    {
      id: "hireme",
      filterCategory: "UI/UX",
      hasUiUx: true,
      hasFlutter: false,
      theme: "pink",
      mockupVariant: "left-high",
      coverImage: "images/mockup.png",
      screenshots: [
        {
          image: "images/SELECT.png",
          captionEn: "Dual Onboarding: Job Seeker & Company Accounts",
          captionAr: "واجهة التسجيل المزدوجة: حساب باحث عن عمل وحساب شركة"
        },
        {
          image: "images/hhire.png",
          captionEn: "Job Matching Feed & Smart Filters",
          captionAr: "صفحة استكشاف الوظائف والفلترة الذكية"
        },
        {
          image: "images/job.png",
          captionEn: "Real-Time Application Status Tracking",
          captionAr: "شاشة متابعة حالة طلبات التوظيف خطوة بخطوة"
        }
      ],
      tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator",],
      behanceUrl: "https://www.behance.net/gallery/251660895/HireMe-Designing-a-Dual-Sided-Freelance-Platform",
      githubUrl: "",
      liveUrl: "",
      en: {
        category: "UI/UX DESIGN & CASE STADY",
        title: "HireMe",
        shortDescription:
          "A recruitment and job-matching mobile application featuring dedicated job seeker and company portals with real-time application tracking.",
        role: " UI/UX Designer",
        duration: "May – June 2026",
        overview:
          "HireMe bridges the gap between local talent and hiring companies through a streamlined mobile platform where candidates can build structured profiles, apply with one tap, and track their interview stages.",
        process: [
          {
            step: "01. Dual-Persona User Flows",
            detail: "Designed separate, intuitive user journeys for job seekers (CV builder, saved jobs, status tracking) and employers (job posting, applicant shortlisting)."
          },
          {
            step: "02. Interactive Prototyping",
            detail: "Built high-fidelity interactive prototypes in Figma to validate navigation clarity and form completion rates."
          },

        ]
      },
      ar: {
        category: "تصميم UI/UX وتطوير تطبيقات الموبايل",
        title: "HireMe",
        shortDescription:
          "تطبيق توظيف ومطابقة وظائف يضم حسابات مخصصة للباحثين عن عمل والشركات مع ميزة تتبع حالة الطلبات.",
        role: " مصممة UI/UX",
        duration: "مايو – يونيو 2026",
        overview:
          "منصة موبايل ذكية تهدف إلى ربط الكفاءات والمهنيين بالشركات الباحثة عن موظفين، مع توفير تجربة سلسة لإنشاء الملف المهني والتقديم السريع ومتابعة مراحل القبول.",
        process: [
          {
            step: "01. تصميم مسارات المستخدم المزدوجة",
            detail: "تصميم تجربة مخصصة للباحث عن عمل (بناء السيرة، حفظ الوظائف، تتبع الطلب) وتجربة موازية لحسابات الشركات (نشر الشواغر وفرز المتقدمين)."
          },
          {
            step: "02. النماذج التفاعلية في Figma",
            detail: "بناء واجهات عالية الدقة ونماذج تفاعلية لاختبار سهولة الاستخدام وسرعة الوصول للوظائف."
          },

        ]
      }
    },
    {
      id: "health-fitness-app",
      filterCategory: "UI/UX",
      hasUiUx: true,
      hasFlutter: false,
      theme: "pink",
      mockupVariant: "left-high",
      coverImage: "images/health.jpg",
      screenshots: [
        {
          image: "images/لوحة التحكم.png",
          captionEn: "Daily Activity Rings, Hydration & Calorie Dashboard",
          captionAr: "لوحة المتابعة اليومية للنشاط البدني والسعرات الحرارية"
        },
        {
          image: "images/التحكم الذكي.png",
          captionEn: "Guided Workout Plans & Progress Analytics",
          captionAr: "خطط التمارين الموجهة وإحصائيات التقدم الأسبوعي"
        }
      ],
      tools: ["Figma", "Custom Animations"],
      behanceUrl: "https://www.behance.net/gallery/251662391/HealthMate-AI-Health-Fitness-App-UX-Case-Study?share=1",
      liveUrl: "",
      en: {
        category: "UI/UX & CASE STADY",
        title: "Health & Fitness App",
        shortDescription:
          "A personalized workout, habit-tracking, and daily wellness mobile companion designed for clarity and motivation.",
        role: "UI/UX Designer & Flutter Developer",
        duration: "2026 • Mobile Product Concept",
        overview:
          "Designed and built to make daily health tracking effortless rather than overwhelming, combining clean visual progress indicators with customizable workout routines.",
        process: [
          {
            step: "01. Information Hierarchy",
            detail: "Prioritized daily metrics (steps, hydration, active workout timer) on a single scannable home dashboard."
          },
          {
            step: "02. Visual Design & Micro-Interactions",
            detail: "Designed smooth progress cards and celebratory habit-completion transitions in Figma and Flutter."
          }
        ]
      },
      ar: {
        category: "تصميم UI/UX & دراسة الحالة ",
        title: "Health & Fitness App",
        shortDescription:
          "تطبيق شخصي لمتابعة التمارين الرياضية والعادات الصحية واللياقة اليومية بتصميم محفّز وواضح.",
        role: "مصممة UXUI",
        duration: "2026 • تصميم تطبيق موبايل",
        overview:
          "تطبيق صحي يركّز على تبسيط متابعة الأهداف اليومية والتمارين الرياضية من خلال رسوم بيانية واضحة وواجهات مريحة للعين.",
        process: [
          {
            step: "01. هيكلة البيانات اليومية",
            detail: "تنظيم المؤشرات الصحية (الخطوات، شرب الماء، التمارين) في لوحة رئيسية سهلة القراءة."
          },
          {
            step: "02. التصميم التفاعلي والحركات",
            detail: "تصميم بطاقات التقدم والحركات التحفيزية عند إنجاز التمارين باستخدام Figma ."
          }
        ]
      }
    },
    {
      id: "fashon",
      filterCategory: "uiux",
      hasUiUx: true,
      hasFlutter: false,
      theme: "lavender",
      mockupVariant: "right-high",
      coverImage: "images/fashon.png",
      screenshots: [
        {
          image: "images/product.png",
          captionEn: "Editorial Lookbook & Curated Collections",
          captionAr: "واجهة استكشاف المجموعات والأزياء بأسلوب مجلات الموضة"
        },
        {
          image: "images/salla.png",
          captionEn: "Product Detail, Size Guide & Seamless Checkout",
          captionAr: "صفحة تفاصيل المنتج ودليل المقاسات وسلة التسوق"
        }
      ],
      tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Interactive Prototyping"],
      behanceUrl: "https://www.behance.net/gallery/244131839/FashiOn-A-Seamless-Fashion-E-Commerce-Experience-",
      githubUrl: "",
      liveUrl: "",
      en: {
        category: "UI/UX CASE STUDY",
        title: "FashOn",
        shortDescription:
          "A modern fashion discovery and curated e-commerce mobile experience with editorial typography and frictionless checkout.",
        role: "UI/UX Designer",
        duration: "2026 • UI/UX Case Study",
        overview:
          "FashOn reimagines mobile fashion shopping as an editorial lookbook experience, helping users discover outfits by style mood while keeping filtering and checkout fast and intuitive.",
        process: [
          {
            step: "01. Competitive UX Audit",
            detail: "Analyzed leading fashion apps to eliminate visual clutter and reduce checkout steps."
          },
          {
            step: "02. Editorial UI System",
            detail: "Combined high-contrast serif headlines with clean product cards and reusable Figma auto-layout components."
          }
        ]
      },
      ar: {
        category: "دراسة حالة UI/UX",
        title: "FashOn",
        shortDescription:
          "تطبيق عصري لاكتشاف الأزياء والتسوق الإلكتروني بتصميم أنيق مستوحى من المجلات العالمية وتجربة شراء سلسة.",
        role: "مصممة UI/UX",
        duration: "2026 • دراسة حالة UI/UX",
        overview:
          "يعيد مشروع FashOn تقديم تجربة تسوق الأزياء عبر الهاتف بأسلوب بصري أنيق يجمع بين سهولة الفلترة والبحث وبين العرض الجذاب للمنتجات.",
        process: [
          {
            step: "01. تحليل تجربة المستخدم والمنافسين",
            detail: "دراسة متاجر الأزياء الإلكترونية لتقليل خطوات الشراء وإزالة التشتت البصري."
          },
          {
            step: "02. بناء مكتبة المكونات في Figma",
            detail: "تصميم بطاقات المنتجات، وصفحة التفاصيل، وسلة التسوق باستخدام Auto-Layout ونظام ألوان متناسق."
          }
        ]
      }
    }
  ],

  // --------------------------------------------------------------------------
  // 4. SKILLS & TECHNOLOGIES (Design, Flutter Development, SE & AI)
  // --------------------------------------------------------------------------
  skills: {
    en: {
      eyebrow: "TOOLS & TECHNOLOGIES",
      heading: "Tools I design and build with.",
      groups: [
        {
          label: "UI/UX DESIGN",
          theme: "pink",
          items: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "Wireframing & Prototyping", "Design Systems"]
        },
        {
          label: "FLUTTER & MOBILE DEVELOPMENT",
          theme: "lavender",
          items: ["Flutter", "Dart", "BLoC & Cubit", "REST APIs (Dio)", "Responsive UI", "Git & GitHub"]
        },

      ]
    },
    ar: {
      eyebrow: "الأدوات والتقنيات",
      heading: "أدوات أصمّم وأبني بها.",
      groups: [
        {
          label: "تصميم تجربة وواجهة المستخدم (UI/UX)",
          theme: "pink",
          items: ["Figma", "Adobe XD", "Photoshop", "Illustrator", "النماذج التفاعلية (Prototyping)", "أنظمة التصميم (Design Systems)"]
        },
        {
          label: "تطوير تطبيقات الموبايل (Flutter)",
          theme: "lavender",
          items: ["Flutter", "Dart", "BLoC & Cubit", "REST APIs (Dio)", "واجهات متجاوبة", "Git & GitHub"]
        },

      ]
    }
  },

  // --------------------------------------------------------------------------
  // 5. EXPERIENCE & ACADEMIC JOURNEY
  // --------------------------------------------------------------------------
  experience: {
    en: {
      eyebrow: "EXPERIENCE & EDUCATION",
      heading: "Academic foundation & practical experience.",
      items: [
        {
          period: "2025 – Present",
          role: "Freelance UI/UX Designer & Flutter Developer",
          organization: "Khamsat & Independent Client Projects",
          description:
            "Designing mobile app interfaces, landing pages, and cross-platform Flutter applications tailored for Arabic and English users."
        },
        {
          period: "2023 – Present (Fourth Year)",
          role: "B.Sc. in Software Engineering",
          organization: "Al-Azhar University — Gaza",
          description:
            "Focusing on software architecture, mobile systems engineering, human-computer interaction, and software project governance."
        },
        {
          period: "NOV 2026",
          role: "CodeMap 2026 Software Engineering Trainee",
          organization: "Taqat Academy (144-Hour Intensive Program)",
          description:
            "Completed intensive training in software architecture design, clean code organization, and building scalable software systems."
        },
        {
          period: "2026",
          role: "Creative Freelancing & Android/Flutter Pathways",
          organization: "Gaza Sky Geeks & Palestinian Center for Programming and Development",
          description:
            "Participated in hands-on mobile engineering workshops and professional freelancing pathways for digital designers and developers."
        }
      ]
    },
    ar: {
      eyebrow: "الخبرات والتعليم",
      heading: "الأساس الأكاديمي والخبرة العملية.",
      items: [
        {
          period: "2025 – حتى الآن",
          role: "مصممة UI/UX ومطورة Flutter مستقلة (Freelancer)",
          organization: "منصة خمسات ومشاريع مستقلة",
          description:
            "تصميم واجهات تطبيقات الموبايل وصفحات الهبوط وتطوير تطبيقات متكاملة باستخدام Flutter باللغتين العربية والإنجليزية."
        },
        {
          period: "2023 – حتى الآن (سنة رابعة)",
          role: "بكالوريوس هندسة البرمجيات",
          organization: "جامعة الأزهر — غزة",
          description:
            "دراسة معمارية البرمجيات، وتصميم النظم، وإدارة المشاريع البرمجية."
        },
        {
          period: "نوفيمبر 2026",
          role: "متدربة هندسة برمجيات — برنامج CodeMap 2026",
          organization: "أكاديمية طاقات (TAQAT) — برنامج مكثف (144 ساعة)",
          description:
            "إتمام تدريب عملي مكثف حول تصميم معمارية البرمجيات، وتنظيم الكود النظيف، وبناء الأنظمة القابلة للتوسع."
        },
        {
          period: "2026",
          role: "مسارات العمل الحر وتطوير تطبيقات الموبايل",
          organization: "Gaza Sky Geeks والمركز الفلسطيني للبرمجة والتطوير",
          description:
            "المشاركة في ورش عمل تطبيقية لتطوير تطبيقات الأندرويد وFlutter ومسار العمل الحر للمصممين والمطورين."
        }
      ]
    }
  },

  // --------------------------------------------------------------------------
  // 6. CERTIFICATES & COURSES (Click any card to open Certificate Lightbox!)
  // --------------------------------------------------------------------------
  certificates: [
    {
      id: "IBM-flutter",
      theme: "pink",
      certificateImage: "images/ibm.jpg",
      credentialUrl: "https://coursera.org/verify/ZEDVNWBHND1X",
      en: {
        organization: "IBM & COURSERA",
        title: "Flutter and Dart: Developing iOS, Android, and Mobile Apps",
        date: "Issued April 17, 2026",
        description:
          "IBM Professional Certificate covering cross-platform mobile development, Dart programming, stateful/stateless widget trees, and responsive mobile UI engineering.",
        buttonLabel: "Click to View Certificate ↗"
      },
      ar: {
        organization: "IBM & COURSERA",
        title: "تطوير تطبيقات iOS وAndroid باستخدام Flutter وDart",
        date: "صدرت في 17 أبريل 2026",
        description:
          "شهادة احترافية معتمدة من IBM عبر Coursera تغطي تطوير التطبيقات متعددة المنصات ولغة Dart وبناء واجهات الموبايل المتجاوبة.",
        buttonLabel: "اضغط لعرض الشهادة ↖"
      }
    },
    {
      id: "taqat-codemap",
      theme: "lavender",
      certificateImage: "images/taqat.jpg",
      credentialUrl: "https://taqat.academy/verify/TQ-2026-00565",
      en: {
        organization: "TAQAT ACADEMY",
        title: "CodeMap 2026 — Software Engineering & Architecture",
        date: "Issued November 2, 2026 • 144 Hours",
        description:
          "Comprehensive 144-hour software engineering training program covering software architecture design, code organization, and scalable systems.",
        buttonLabel: "Click to View Certificate ↗"
      },
      ar: {
        organization: "أكاديمية طاقات (TAQAT)",
        title: "برنامج CodeMap 2026 لهندسة ومعمارية البرمجيات",
        date: "صدرت في 2 نوفمبر 2026 • 144 ساعة تدريبية",
        description:
          "برنامج تدريبي مكثف بواقع 144 ساعة في تصميم معمارية البرمجيات وتنظيم الكود وبناء الأنظمة البرمجية القابلة للتوسع.",
        buttonLabel: "اضغط لعرض الشهادة ↖"
      }
    },
    {
      id: "educba-flutter-ui",
      theme: "pink",
      certificateImage: "images/FLUTTER2.jpg",
      credentialUrl: "https://coursera.org/verify/UCWG7QZANF9Y",
      en: {
        organization: "EDUCBA & COURSERA",
        title: "Apply Intermediate Flutter UI Design & Interaction",
        date: "Issued September 19, 2026",
        description:
          "Online course authorized by EDUCBA and offered through Coursera focusing on intermediate Flutter UI design patterns, layouts, and interactive user experiences.",
        buttonLabel: "Click to View Certificate ↗"
      },
      ar: {
        organization: "EDUCBA & COURSERA",
        title: "تطبيق تصميم واجهات وتفاعل Flutter للمستوى المتوسط",
        date: "صدرت في 19 سبتمبر 2026",
        description:
          "دورة تدريبية معتمدة من EDUCBA ومقدّمة عبر Coursera تركز على تصميم واجهات المستخدم التفاعلية في Flutter للمستوى المتوسط.",
        buttonLabel: "اضغط لعرض الشهادة ↖"
      }
    },
    {
      id: "anthropic-ai-fluency",
      theme: "lavender",
      certificateImage: "images/AI.jpg",
      credentialUrl: "https://anthropic.com",
      en: {
        organization: "ANTHROPIC EDUCATION",
        title: "AI Fluency: Framework & Foundations",
        date: "Issued 2026",
        description:
          "Certificate of completion from Anthropic covering practical AI fluency frameworks, responsible collaboration with AI systems, and foundational concepts.",
        buttonLabel: "Click to View Certificate ↗"
      },
      ar: {
        organization: "ANTHROPIC EDUCATION",
        title: "إتقان الذكاء الاصطناعي: الإطار والأساسيات (AI Fluency)",
        date: "صدرت في 2026",
        description:
          "شهادة إتمام من Anthropic تغطي أطر العمل الأساسية للتعامل الاحترافي والفعّال مع أنظمة الذكاء الاصطناعي.",
        buttonLabel: "اضغط لعرض الشهادة ↖"
      }
    },
    {
      id: "anthropic-claude-api",
      theme: "pink",
      certificateImage: "images/API.jpg",
      credentialUrl: "https://anthropic.com",
      en: {
        organization: "ANTHROPIC EDUCATION",
        title: "Claude with the Anthropic API",
        date: "Issued 2026",
        description:
          "Hands-on technical certification in building AI-powered applications, structured prompts, tool use, and integrations using the Anthropic API.",
        buttonLabel: "Click to View Certificate ↗"
      },
      ar: {
        organization: "ANTHROPIC EDUCATION",
        title: "تطوير التطبيقات باستخدام Claude و Anthropic API",
        date: "صدرت في 2026",
        description:
          "شهادة عملية من Anthropic في بناء التطبيقات المدعومة بالذكاء الاصطناعي ودمج Claude عبر الواجهة البرمجية (API).",
        buttonLabel: "اضغط لعرض الشهادة ↖"
      }
    },
    {
      id: "anthropic-claude-code-101",
      theme: "lavender",
      certificateImage: "images/cloudecode.jpg",
      credentialUrl: "",
      en: {
        organization: "ANTHROPIC EDUCATION",
        title: "Claude Code 101",
        date: "Issued 2026",
        description:
          "Certificate of completion from Anthropic covering AI-assisted software engineering workflows, code refactoring, and developer productivity with Claude Code.",
        buttonLabel: "Click to View Certificate ↗"
      },
      ar: {
        organization: "ANTHROPIC EDUCATION",
        title: "أساسيات Claude Code 101",
        date: "صدرت في 2026",
        description:
          "شهادة إتمام من Anthropic حول توظيف Claude Code في تسريع تطوير البرمجيات وتحسين جودة الكود وتنظيم المشاريع.",
        buttonLabel: "اضغط لعرض الشهادة ↖"
      }
    },
    {
      id: "langchain-ai-agents",
      theme: "pink",
      certificateImage: "images/lang.jpg",
      credentialUrl: "https://academy.langchain.com/certificates/inowujc1ac",
      en: {
        organization: "LANGCHAIN",
        title: "LangChain & AI Agent Integration",
        date: "Issued August 2026",
        description:
          "Certification in building LLM-powered chains, retrieval workflows, and autonomous AI agent integrations using LangChain.",
        buttonLabel: "Click to View Certificate ↗"
      },
      ar: {
        organization: "LANGCHAIN",
        title: "تطوير وتكامل وكلاء الذكاء الاصطناعي باستخدام LangChain",
        date: "صدرت في أغسطس 2026",
        description:
          "شهادة متخصصة في بناء وتكامل أنظمة ووكلاء الذكاء الاصطناعي باستخدام إطار العمل LangChain.",
        buttonLabel: "اضغط لعرض الشهادة ↖"
      }
    },
    {
      id: "khebra-uiux",
      theme: "pink",
      certificateImage: "images/khebra-uiux.jpg",
      credentialUrl: "",
      en: {
        organization: "KHEBRA PLATFORM",
        title: "UI/UX Design Fundamentals",
        date: "Issued October 29, 2026",
        description:
          "Certificate of expertise awarded upon successfully passing the UI/UX Design Fundamentals examination on Khebra.",
        buttonLabel: "Click to View Certificate ↗"
      },
      ar: {
        organization: "منصة خبرة (Khebra)",
        title: "شهادة خبرة — أساسيات تصميم UI/UX",
        date: "صدرت في 29 أكتوبر 2026",
        description:
          "شهادة خبرة مُنحت بعد النجاح بإكمال اختبار أساسيات تصميم واجهة وتجربة المستخدم (UI/UX).",
        buttonLabel: "اضغط لعرض الشهادة ↖"
      }
    },
    {
      id: "gtb-flutter",
      theme: "lavender",
      certificateImage: "images/gtb.jpg",
      credentialUrl: "",
      en: {
        organization: "GAZA TECH BUILDERS (GTB)",
        title: "Flutter Development Fundamentals & Mobile Roadmap",
        date: "Issued June 2026",
        description:
          "Practical workshop certification focused on Flutter widget architecture, state management patterns, and mobile engineering roadmaps.",
        buttonLabel: "Click to View Certificate ↗"
      },
      ar: {
        organization: "GAZA TECH BUILDERS (GTB)",
        title: "أساسيات تطوير تطبيقات Flutter وخارطة طريق الموبايل",
        date: "صدرت في يونيو 2026",
        description:
          "شهادة مشاركة وتدريب عملي في أساسيات إطار العمل Flutter وبناء تطبيقات الهواتف الذكية.",
        buttonLabel: "اضغط لعرض الشهادة ↖"
      }
    }
  ],

  // --------------------------------------------------------------------------
  // 7. UI LABELS & NAVIGATION TRANSLATIONS
  // --------------------------------------------------------------------------
  ui: {
    en: {
      navHome: "Home",
      navAbout: "About",
      navCrafts: "Services",
      navProjects: "Projects",
      navSkills: "Skills",
      navExperience: "Experience",
      navCertificates: "Certificates",
      navContact: "Contact",
      navCta: "Let's Talk",
      langToggle: "عربي",
      heroBtnPrimary: "Explore My Work",
      heroBtnSecondary: "Let's Talk",
      craftsEyebrow: "WHAT I DO",
      craftsHeading: "Two crafts, one product.",
      projectsEyebrow: "SELECTED WORK",
      projectsHeading: "Featured projects",
      filterAll: "All Projects",
      filterUiUx: "UI/UX Design",
      filterFlutter: "Flutter Apps",
      projectCardCta: "View Case Study →",
      backToProjects: "← Back to All Projects",
      caseStudyRole: "MY ROLE",
      caseStudyDuration: "TIMELINE",
      caseStudyTools: "TOOLS & TECH",
      caseStudyOverview: "Project Overview",
      caseStudyProcess: "Design & Engineering Process",
      caseStudyScreenshots: "Project Screenshots & Visuals (Click to Enlarge)",
      btnBehance: "View on Behance ↗",
      btnGithub: "View Source on GitHub ↗",
      btnLive: "Live Preview ↗",
      certsEyebrow: "CERTIFICATES & COURSES",
      certsHeading: "Recognition along the way.",
      certModalBadge: "OFFICIAL CERTIFICATE PREVIEW",
      certModalVerify: "Verify Credential Online ↗",
      certModalClose: "Close Preview",
      contactEyebrow: "WHAT'S NEXT",
      contactHeading: "Let's Create<br/>Something<br/>Meaningful<br/>Together.",
      contactSub: "Available for UI/UX design projects, Flutter mobile development, and software engineering collaborations.",
      footerCopy: "© 2026 Shoroq Taffesh — UI/UX Designer & Flutter Developer."
    },
    ar: {
      navHome: "الرئيسية",
      navAbout: "نبذة عني",
      navCrafts: "ماذا أقدم",
      navProjects: "المشاريع",
      navSkills: "المهارات",
      navExperience: "الخبرات",
      navCertificates: "الشهادات",
      navContact: "تواصل معي",
      navCta: "تواصل معي",
      langToggle: "EN",
      heroBtnPrimary: "استكشف أعمالي",
      heroBtnSecondary: "تواصل معي",
      craftsEyebrow: "ماذا أقدم",
      craftsHeading: "حرفتان، منتج واحد متكامل.",
      projectsEyebrow: "أعمال مختارة",
      projectsHeading: "مشاريع مميزة",
      filterAll: "جميع المشاريع",
      filterUiUx: "تصميم UI/UX",
      filterFlutter: "تطبيقات Flutter",
      projectCardCta: "عرض تفاصيل المشروع ←",
      backToProjects: "→ العودة إلى جميع المشاريع",
      caseStudyRole: "دوري في المشروع",
      caseStudyDuration: "الفترة الزمنية",
      caseStudyTools: "الأدوات والتقنيات",
      caseStudyOverview: "نظرة عامة على المشروع",
      caseStudyProcess: "مراحل التصميم والتطوير البرمجي",
      caseStudyScreenshots: "لقطات شاشة المشروع (اضغط لتكبير الصورة)",
      btnBehance: "عرض على Behance ↖",
      btnGithub: "الكود المصدري على GitHub ↖",
      btnLive: "معاينة حية ↖",
      certsEyebrow: "الشهادات والدورات التدريبية",
      certsHeading: "محطات وشهادات على الطريق.",
      certModalBadge: "معاينة الشهادة المعتمدة",
      certModalVerify: "التحقق من الشهادة عبر الإنترنت ↖",
      certModalClose: "إغلاق المعاينة",
      contactEyebrow: "الخطوة القادمة",
      contactHeading: "لنصنع معاً<br/>شيئاً مميزاً<br/>وذا أثر.",
      contactSub: "متاحة لمشاريع تصميم UI/UX وتطوير تطبيقات الموبايل بـ Flutter والتعاون البرمجي.",
      footerCopy: "© 2026 شروق طافش — مصممة UI/UX ومطورة Flutter."
    }
  }
};
