export const translations = {
  en: {
    nav: {
      about: "About",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      contact: "Contact",
      menu: "Menu",
      skip: "Skip to content",
      language: "Change language",
      theme: { system: "System theme", light: "Light theme", dark: "Dark theme" },
    },
    hero: {
      role: "Full Stack Developer",
      heading: "I build complete products, from the database to the screen.",
      description:
        "I work with .NET and Node.js on the backend, and React and Next.js on the frontend. Over 4+ years I have shipped learning platforms, messaging systems and websites that people use in several languages.",
      cta: "Get in touch",
      viewWork: "View my work",
      facts: [
        { label: "Working on", value: "Triplenso, an AI learning workspace" },
        { label: "Experience", value: "4+ years, since 2022" },
        { label: "I speak", value: "Arabic, Turkish and English" },
      ],
    },
    about: {
      title: "About me",
      content: [
        "I'm a computer engineering student with more than 4 years of professional experience. I started on the backend with .NET and C#, where I learned to build systems that stay reliable as they grow.",
        "Today I work across the whole product: APIs and databases, web interfaces, real-time features and, most recently, a native Android app. I care about AI features that solve a real problem, and about interfaces that feel as natural in Arabic as they do in English or Turkish.",
        "I also teach. For over three years I have taught programming and school subjects to students of different ages, and I lead Quran memorization circles. Teaching taught me to explain things simply, and it shows in how I design software.",
      ],
    },
    skills: {
      title: "Skills and technologies",
      subtitle: "What I use to take a product from idea to production.",
      backend: "Backend",
      frontend: "Frontend",
      mobile: "Mobile",
      databases: "Databases",
      tools: "Tools and practices",
      languages: "Languages",
      spoken: ["Arabic (native)", "Turkish (fluent)", "English (professional)"],
    },
    projects: {
      title: "Selected projects",
      subtitle: "Three products I'm most involved in, then more of my work.",
      more: "More projects",
      buttons: { code: "Code", visit: "Visit site" },
      featured: {
        triplenso: {
          title: "Triplenso",
          kind: "AI learning workspace",
          description:
            "Students add PDFs, videos, websites and notes, then get answers with citations, quizzes, flashcards, podcasts and shared whiteboards. I'm a full stack developer on the team, working on the web app, the API and the Android app.",
          points: [
            "A voice tutor that talks with the student while it writes and draws on a live whiteboard",
            "The full product in nine languages, with localized pages for search engines",
            "Subscriptions, usage limits and the admin analytics dashboard",
            "A native Android app in Kotlin and Jetpack Compose, in development",
          ],
        },
        maragi: {
          title: "Maragi Charity Organization",
          kind: "Humanitarian organization website",
          description:
            "The official website of a Sudanese organization that has sponsored orphans and fed families since 2011. I built it with Next.js to present its work clearly to donors and partners.",
          points: [
            "Three complete languages: Arabic, Turkish and English, with right-to-left support",
            "An interactive map of Sudan that shows the organization's work in each state",
            "14 project pages, a timeline since 2011 and a photo and video archive",
            "Pre-rendered pages with structured data, so they load fast and are easy to find",
          ],
        },
        hafiz: {
          title: "Hafiz Platform",
          kind: "Quran school management",
          description:
            "A cloud platform for Quran memorization circles and schools. Teachers grade each recitation on the Mushaf page itself, while administrators and parents follow every student. I built most of it, from the .NET API to the interface.",
          points: [
            "Grading by tapping the word on the Mushaf page, with the score calculated automatically",
            "Recitation booking and automatic reminders, including through Telegram",
            "Exams built for each student, and certificates verified by QR code",
            "A separate space for each school, with statistics and Excel export",
          ],
        },
      },
      items: {
        uqab: {
          title: "UQAB Drone Ground Station",
          description:
            "Software and network engineer on the team's ground control station: the MAVLink telemetry link and the networking between drone and interface. I also built the team's website.",
        },
        eczais: {
          title: "Eczaiş Pharmacy Jobs",
          description:
            "A platform that connects verified pharmacies with professionals for flexible shifts. I built the interface from the landing page to the portal, and contributed to the system architecture.",
        },
        alsarh: {
          title: "Alsarh Visa Platform",
          description:
            "A visa services platform. I built the entire interface, from the public pages to the applicant portal, and connected it to the CMS.",
        },
        buildOurselves: {
          title: "Let's Build Ourselves",
          description:
            "A charity platform for mosques and lessons. I built the full website and the admin panel for managing mosques, publishing content and tracking statistics.",
        },
        unimsgs: {
          title: "Unimsgs",
          description:
            "A messaging platform with workflow automation, failover between providers and detailed reports. I worked on both the backend services and the interface.",
        },
        wasla2: {
          title: "Waslatech WhatsApp API",
          description:
            "A gateway for managing several WhatsApp numbers, automated messages and chats. I designed and built the landing page and worked on the .NET and Vue.js integration.",
        },
        wasla: {
          title: "Waslatech Chrome Extension",
          description:
            "Productivity tools for businesses on WhatsApp Web. I built it end to end: interface, script injection, translation and communication between scripts.",
        },
        bazarat: {
          title: "Bazarat E-Commerce",
          description:
            "An online store builder with a merchant portal and storefront. I worked on a modular codebase, store SEO, the Vue.js interface and data access with Dapper.",
        },
      },
    },
    experience: {
      title: "Experience",
      items: {
        triplenso: {
          title: "Full Stack Developer",
          company: "Triplenso",
          period: "2026 to present",
          duration: "",
          description:
            "I develop an AI learning platform with a small team. My work covers the voice tutor and its live whiteboard, support for nine languages, subscriptions and admin analytics, and I'm building the native Android app.",
        },
        freelance: {
          title: "Full Stack Developer",
          company: "Freelance",
          period: "2025 to present",
          duration: "",
          description:
            "I build web applications and websites for clients, from content management systems to multilingual sites. Recent work includes the Maragi Charity Organization website, Eczaiş and the Alsarh visa platform.",
        },
        script: {
          title: "Full Stack Developer, Intern",
          company: "SCRIPT Teknoloji",
          period: "2025",
          duration: "1 month",
          description:
            "I worked full time on Mawja, a platform for the Middle East, using Express.js, MongoDB, Next.js and React.",
        },
        plutosoft: {
          title: "Junior Full Stack Developer",
          company: "Plutosoft",
          period: "2022 to 2024",
          duration: "2+ years",
          description:
            "My first role in software. I worked in a team on messaging, e-commerce and WhatsApp products with C#, SQL and Vue.js, and learned to deliver reliable work on real deadlines.",
        },
      },
    },
    education: {
      title: "Education",
      degree: "Bachelor of Computer Engineering",
      university: "Fatih Sultan Mehmet Vakıf University",
      period: "2023 to 2027",
      description:
        "I study software development, algorithms and data structures alongside my professional work.",
      visitUniversity: "Visit university",
    },
    interests: {
      title: "What I'm exploring",
      items: {
        ai: {
          title: "Artificial intelligence",
          description: "Voice, text analysis and automation, built into products people already use.",
        },
        architecture: {
          title: "Scalable architecture",
          description: "Clean structure and design patterns that keep a system easy to change.",
        },
        webdev: {
          title: "Better web experiences",
          description: "Performance, SEO and interfaces that work well in every language.",
        },
      },
    },
    contact: {
      title: "Let's talk about your project",
      subtitle: "Tell me what you want to build. I'm open to new projects, job opportunities and collaborations.",
      form: {
        name: "Your name",
        email: "Your email",
        message: "Your message",
        send: "Send via WhatsApp",
      },
      direct: "Or reach me directly",
      whatsapp: {
        template:
          "Hello Ahmad!\n\nName: {name}\nEmail: {email}\n\nMessage:\n{message}\n\nSent from your portfolio website.",
      },
    },
  },
  // \u200e keeps the dot of .NET and the # of C# on the correct side in right-to-left text
  ar: {
    nav: {
      about: "نبذة",
      skills: "المهارات",
      projects: "المشاريع",
      experience: "الخبرة",
      contact: "تواصل",
      menu: "القائمة",
      skip: "انتقل إلى المحتوى",
      language: "تغيير اللغة",
      theme: { system: "مظهر النظام", light: "المظهر الفاتح", dark: "المظهر الداكن" },
    },
    hero: {
      role: "مطوّر ويب متكامل",
      heading: "أبني منتجات متكاملة، من قاعدة البيانات إلى الشاشة.",
      description:
        "أعمل بـ \u200e.NET و Node.js في الواجهة الخلفية، وبـ React و Next.js في الواجهة الأمامية. خلال أكثر من 4 سنوات طوّرت منصات تعليمية وأنظمة مراسلة ومواقع يستخدمها الناس بعدة لغات.",
      cta: "تواصل معي",
      viewWork: "شاهد أعمالي",
      facts: [
        { label: "أعمل حاليًا على", value: "Triplenso، مساحة تعلّم بالذكاء الاصطناعي" },
        { label: "الخبرة", value: "أكثر من 4 سنوات، منذ 2022" },
        { label: "أتحدث", value: "العربية والتركية والإنجليزية" },
      ],
    },
    about: {
      title: "نبذة عني",
      content: [
        "أنا طالب هندسة حاسوب بخبرة مهنية تزيد على 4 سنوات. بدأت بتطوير الواجهة الخلفية باستخدام \u200e.NET و C#\u200e، وهناك تعلّمت كيف أبني أنظمة تبقى موثوقة مع نموّها.",
        "اليوم أعمل على المنتج كاملًا: واجهات برمجية وقواعد بيانات، وواجهات ويب، وميزات تعمل في الوقت الحقيقي، ومؤخرًا تطبيق أندرويد أصلي. أهتم بميزات الذكاء الاصطناعي التي تحل مشكلة حقيقية، وبواجهات مريحة بالعربية كما هي بالإنجليزية والتركية.",
        "وأنا أيضًا مدرّس. منذ أكثر من ثلاث سنوات أدرّس البرمجة والمواد الدراسية لطلاب من أعمار مختلفة، وأقود حلقات لتحفيظ القرآن الكريم. علّمني التدريس أن أشرح الأمور ببساطة، وهذا ينعكس على البرامج التي أصمّمها.",
      ],
    },
    skills: {
      title: "المهارات والتقنيات",
      subtitle: "ما أستخدمه لأنقل المنتج من الفكرة إلى التشغيل الفعلي.",
      backend: "الواجهة الخلفية",
      frontend: "الواجهة الأمامية",
      mobile: "تطبيقات الجوال",
      databases: "قواعد البيانات",
      tools: "الأدوات والممارسات",
      languages: "اللغات",
      spoken: ["العربية (اللغة الأم)", "التركية (بطلاقة)", "الإنجليزية (مستوى مهني)"],
    },
    projects: {
      title: "مشاريع مختارة",
      subtitle: "أبرز ثلاثة منتجات عملت عليها، ثم بقية أعمالي.",
      more: "مشاريع أخرى",
      buttons: { code: "الكود", visit: "زيارة الموقع" },
      featured: {
        triplenso: {
          title: "Triplenso",
          kind: "مساحة تعلّم بالذكاء الاصطناعي",
          description:
            "يضيف الطالب ملفات PDF وفيديوهات ومواقع وملاحظات، فيحصل على إجابات موثّقة بمصادرها، واختبارات وبطاقات مراجعة وبودكاست وسبورات مشتركة. أعمل ضمن الفريق كمطوّر متكامل على تطبيق الويب والواجهة البرمجية وتطبيق الأندرويد.",
          points: [
            "معلّم صوتي يتحدث مع الطالب وهو يكتب ويرسم على سبورة حيّة",
            "المنتج كاملًا بتسع لغات، مع صفحات مهيّأة لمحركات البحث بكل لغة",
            "الاشتراكات وحدود الاستخدام ولوحة التحليلات للإدارة",
            "تطبيق أندرويد أصلي بـ Kotlin و Jetpack Compose، قيد التطوير",
          ],
        },
        maragi: {
          title: "منظمة مراقي الخيرية",
          kind: "موقع منظمة إنسانية",
          description:
            "الموقع الرسمي لمنظمة سودانية تكفل الأيتام وتطعم الأسر منذ عام 2011. بنيته باستخدام Next.js ليعرض عمل المنظمة بوضوح أمام المتبرعين والشركاء.",
          points: [
            "ثلاث لغات كاملة: العربية والتركية والإنجليزية، مع دعم الكتابة من اليمين إلى اليسار",
            "خريطة تفاعلية للسودان تعرض عمل المنظمة في كل ولاية",
            "14 صفحة للمشاريع، وخط زمني منذ 2011، وأرشيف للصور والفيديو",
            "صفحات مُجهّزة مسبقًا ببيانات منظّمة، فتفتح بسرعة ويسهل العثور عليها",
          ],
        },
        hafiz: {
          title: "منصة الحافظ",
          kind: "إدارة مدارس القرآن الكريم",
          description:
            "منصة سحابية لحلقات تحفيظ القرآن ومدارسه. يقيّم المعلّم التسميع على صفحة المصحف نفسها، وتتابع الإدارة وأولياء الأمور كل طالب. بنيت معظمها، من الواجهة البرمجية بـ \u200e.NET إلى واجهة المستخدم.",
          points: [
            "التقييم بلمس الكلمة على صفحة المصحف، مع حساب الدرجة تلقائيًا",
            "حجز مواعيد التسميع وتذكيرات تلقائية، ومنها عبر تيليجرام",
            "اختبارات مخصّصة لكل طالب، وشهادات يمكن التحقق منها برمز QR",
            "مساحة مستقلة لكل مدرسة، مع إحصائيات وتصدير إلى Excel",
          ],
        },
      },
      items: {
        uqab: {
          title: "المحطة الأرضية لطائرة UQAB",
          description:
            "مهندس برمجيات وشبكات في محطة التحكم الأرضية للطائرة المسيّرة: ربط القياس عن بُعد عبر MAVLink والشبكة بين الطائرة والواجهة. كما بنيت موقع الفريق.",
        },
        eczais: {
          title: "Eczaiş لوظائف الصيدليات",
          description:
            "منصة تربط الصيدليات الموثّقة بالعاملين في المجال لمناوبات مرنة. بنيت الواجهة من صفحة الهبوط إلى البوابة، وساهمت في تصميم بنية النظام.",
        },
        alsarh: {
          title: "منصة الصرح للتأشيرات",
          description:
            "منصة لخدمات التأشيرات. بنيت الواجهة كاملة، من الصفحات العامة إلى بوابة المتقدمين، وربطتها بنظام إدارة المحتوى.",
        },
        buildOurselves: {
          title: "فلنبنِ أنفسنا",
          description:
            "منصة خيرية للمساجد والدروس. بنيت الموقع كاملًا ولوحة الإدارة التي تدير المساجد وتنشر المحتوى وتتابع الإحصائيات.",
        },
        unimsgs: {
          title: "Unimsgs",
          description:
            "منصة مراسلة مع أتمتة لسير العمل، وتحويل تلقائي بين المزوّدين عند الأعطال، وتقارير مفصّلة. عملت على الخدمات الخلفية وعلى الواجهة.",
        },
        wasla2: {
          title: "واجهة واتساب البرمجية من Waslatech",
          description:
            "بوابة لإدارة عدة أرقام واتساب والرسائل الآلية والمحادثات. صمّمت صفحة الهبوط ونفّذتها، وعملت على الربط بـ \u200e.NET و Vue.js.",
        },
        wasla: {
          title: "إضافة Waslatech لمتصفح كروم",
          description:
            "أدوات إنتاجية للشركات على واتساب ويب. طوّرتها من البداية إلى النهاية: الواجهة وحقن السكربتات والترجمة والتواصل بين السكربتات.",
        },
        bazarat: {
          title: "بازارات للتجارة الإلكترونية",
          description:
            "منصة لإنشاء المتاجر تضم بوابة للتاجر وواجهة للمتجر. عملت على كود مقسّم إلى وحدات، وتهيئة المتاجر لمحركات البحث، وواجهة Vue.js، والوصول إلى البيانات عبر Dapper.",
        },
      },
    },
    experience: {
      title: "الخبرة",
      items: {
        triplenso: {
          title: "مطوّر ويب متكامل",
          company: "Triplenso",
          period: "2026 حتى الآن",
          duration: "",
          description:
            "أطوّر منصة تعلّم بالذكاء الاصطناعي مع فريق صغير. يشمل عملي المعلّم الصوتي وسبورته الحيّة، ودعم تسع لغات، والاشتراكات وتحليلات الإدارة، وأبني تطبيق الأندرويد الأصلي.",
        },
        freelance: {
          title: "مطوّر ويب متكامل",
          company: "عمل حر",
          period: "2025 حتى الآن",
          duration: "",
          description:
            "أبني تطبيقات ومواقع ويب للعملاء، من أنظمة إدارة المحتوى إلى المواقع متعددة اللغات. من أحدث أعمالي موقع منظمة مراقي الخيرية ومنصتا Eczaiş والصرح للتأشيرات.",
        },
        script: {
          title: "مطوّر ويب متكامل، متدرّب",
          company: "SCRIPT Teknoloji",
          period: "2025",
          duration: "شهر واحد",
          description:
            "عملت بدوام كامل على مشروع «موجة»، وهو منصة موجّهة إلى الشرق الأوسط، باستخدام Express.js و MongoDB و Next.js و React.",
        },
        plutosoft: {
          title: "مطوّر ويب متكامل، مبتدئ",
          company: "Plutosoft",
          period: "2022 إلى 2024",
          duration: "أكثر من سنتين",
          description:
            "أول عمل لي في البرمجة. عملت ضمن فريق على منتجات للمراسلة والتجارة الإلكترونية وواتساب باستخدام C#\u200e و SQL و Vue.js، وتعلّمت تسليم عمل موثوق في مواعيد حقيقية.",
        },
      },
    },
    education: {
      title: "التعليم",
      degree: "بكالوريوس هندسة الحاسوب",
      university: "جامعة السلطان محمد الفاتح الوقفية",
      period: "2023 إلى 2027",
      description: "أدرس تطوير البرمجيات والخوارزميات وهياكل البيانات إلى جانب عملي المهني.",
      visitUniversity: "زيارة موقع الجامعة",
    },
    interests: {
      title: "ما أستكشفه الآن",
      items: {
        ai: {
          title: "الذكاء الاصطناعي",
          description: "الصوت وتحليل النصوص والأتمتة، داخل منتجات يستخدمها الناس فعلًا.",
        },
        architecture: {
          title: "البنية القابلة للتوسّع",
          description: "تنظيم نظيف وأنماط تصميم تُبقي النظام سهل التعديل.",
        },
        webdev: {
          title: "تجربة ويب أفضل",
          description: "السرعة والظهور في محركات البحث، وواجهات تعمل جيدًا بكل لغة.",
        },
      },
    },
    contact: {
      title: "لنتحدث عن مشروعك",
      subtitle: "أخبرني بما تريد بناءه. يسعدني النقاش حول المشاريع الجديدة وفرص العمل والتعاون.",
      form: {
        name: "اسمك",
        email: "بريدك الإلكتروني",
        message: "رسالتك",
        send: "إرسال عبر واتساب",
      },
      direct: "أو تواصل معي مباشرة",
      whatsapp: {
        template:
          "مرحباً أحمد!\n\nالاسم: {name}\nالبريد الإلكتروني: {email}\n\nالرسالة:\n{message}\n\nتم الإرسال من موقعك الشخصي.",
      },
    },
  },
  tr: {
    nav: {
      about: "Hakkımda",
      skills: "Yetenekler",
      projects: "Projeler",
      experience: "Deneyim",
      contact: "İletişim",
      menu: "Menü",
      skip: "İçeriğe geç",
      language: "Dili değiştir",
      theme: { system: "Sistem teması", light: "Açık tema", dark: "Koyu tema" },
    },
    hero: {
      role: "Full Stack Geliştirici",
      heading: "Veritabanından ekrana kadar eksiksiz ürünler geliştiriyorum.",
      description:
        "Backend tarafında .NET ve Node.js, frontend tarafında React ve Next.js ile çalışıyorum. 4 yılı aşkın sürede öğrenme platformları, mesajlaşma sistemleri ve birden çok dilde kullanılan web siteleri geliştirdim.",
      cta: "İletişime geç",
      viewWork: "Çalışmalarımı gör",
      facts: [
        { label: "Şu anki işim", value: "Triplenso, yapay zekalı öğrenme alanı" },
        { label: "Deneyim", value: "2022'den beri, 4+ yıl" },
        { label: "Konuştuğum diller", value: "Arapça, Türkçe ve İngilizce" },
      ],
    },
    about: {
      title: "Hakkımda",
      content: [
        "4 yılı aşkın profesyonel deneyime sahip bir bilgisayar mühendisliği öğrencisiyim. .NET ve C# ile backend tarafında başladım; büyüdükçe güvenilir kalan sistemler kurmayı orada öğrendim.",
        "Bugün ürünün tamamında çalışıyorum: API'ler ve veritabanları, web arayüzleri, gerçek zamanlı özellikler ve son olarak yerel bir Android uygulaması. Gerçek bir sorunu çözen yapay zeka özelliklerine ve Arapçada da Türkçe ve İngilizcedeki kadar doğal hissettiren arayüzlere önem veriyorum.",
        "Aynı zamanda öğretmenim. Üç yılı aşkın süredir farklı yaşlardan öğrencilere programlama ve okul dersleri veriyor, Kur'an ezber halkalarına liderlik ediyorum. Öğretmek bana konuları sade anlatmayı öğretti; bu, tasarladığım yazılımlara da yansıyor.",
      ],
    },
    skills: {
      title: "Yetenekler ve teknolojiler",
      subtitle: "Bir ürünü fikirden canlıya taşırken kullandıklarım.",
      backend: "Backend",
      frontend: "Frontend",
      mobile: "Mobil",
      databases: "Veritabanları",
      tools: "Araçlar ve yöntemler",
      languages: "Diller",
      spoken: ["Arapça (ana dil)", "Türkçe (akıcı)", "İngilizce (profesyonel)"],
    },
    projects: {
      title: "Seçilmiş projeler",
      subtitle: "En çok emek verdiğim üç ürün ve ardından diğer çalışmalarım.",
      more: "Diğer projeler",
      buttons: { code: "Kod", visit: "Siteyi ziyaret et" },
      featured: {
        triplenso: {
          title: "Triplenso",
          kind: "Yapay zekalı öğrenme alanı",
          description:
            "Öğrenciler PDF, video, web sitesi ve notlarını ekler; kaynak gösteren yanıtlar, testler, bilgi kartları, podcast'ler ve ortak tahtalar elde eder. Ekipte full stack geliştirici olarak web uygulaması, API ve Android uygulaması üzerinde çalışıyorum.",
          points: [
            "Canlı bir tahtaya yazıp çizerken öğrenciyle konuşan sesli öğretmen",
            "Arama motorlarına uygun yerelleştirilmiş sayfalarla dokuz dilde ürün",
            "Abonelikler, kullanım sınırları ve yönetici analiz paneli",
            "Kotlin ve Jetpack Compose ile geliştirilmekte olan yerel Android uygulaması",
          ],
        },
        maragi: {
          title: "Maragi İnsani Yardım Vakfı",
          kind: "İnsani yardım kuruluşu sitesi",
          description:
            "2011'den beri yetimlere sahip çıkan ve ailelere gıda ulaştıran Sudanlı bir kuruluşun resmî sitesi. Çalışmalarını bağışçılara ve ortaklara açıkça anlatmak için Next.js ile geliştirdim.",
          points: [
            "Sağdan sola yazım desteğiyle üç tam dil: Arapça, Türkçe ve İngilizce",
            "Kuruluşun her eyaletteki çalışmalarını gösteren etkileşimli Sudan haritası",
            "14 proje sayfası, 2011'den bugüne zaman çizelgesi, fotoğraf ve video arşivi",
            "Hızlı açılan ve kolay bulunan, yapılandırılmış verili ön işlenmiş sayfalar",
          ],
        },
        hafiz: {
          title: "Hafız Platformu",
          kind: "Kur'an okulu yönetimi",
          description:
            "Kur'an ezber halkaları ve okulları için bulut platformu. Öğretmen okuyuşu doğrudan Mushaf sayfasında değerlendirir; yönetim ve veliler her öğrenciyi takip eder. .NET API'sinden arayüze kadar büyük bölümünü ben geliştirdim.",
          points: [
            "Mushaf sayfasında kelimeye dokunarak değerlendirme ve otomatik puan",
            "Okuma randevuları ve Telegram dahil otomatik hatırlatmalar",
            "Her öğrenciye özel sınavlar ve QR kodla doğrulanan sertifikalar",
            "Her okula ayrı alan, istatistikler ve Excel'e aktarma",
          ],
        },
      },
      items: {
        uqab: {
          title: "UQAB Drone Yer İstasyonu",
          description:
            "Takımın yer kontrol istasyonunda yazılım ve ağ mühendisliği: MAVLink telemetri bağlantısı ve drone ile arayüz arasındaki ağ. Takımın web sitesini de geliştirdim.",
        },
        eczais: {
          title: "Eczaiş Eczane İş Platformu",
          description:
            "Doğrulanmış eczaneleri esnek nöbetler için eczacılık çalışanlarıyla buluşturan platform. Açılış sayfasından portala kadar arayüzü geliştirdim ve sistem mimarisine katkı sağladım.",
        },
        alsarh: {
          title: "Alsarh Vize Platformu",
          description:
            "Vize hizmetleri platformu. Herkese açık sayfalardan başvuru portalına kadar tüm arayüzü geliştirdim ve CMS'e bağladım.",
        },
        buildOurselves: {
          title: "Kendimizi İnşa Edelim",
          description:
            "Camiler ve dersler için bir hayır platformu. Sitenin tamamını ve camileri yöneten, içerik yayınlayan ve istatistikleri izleyen yönetici panelini geliştirdim.",
        },
        unimsgs: {
          title: "Unimsgs",
          description:
            "İş akışı otomasyonu, sağlayıcılar arası yedekleme ve ayrıntılı raporlar sunan mesajlaşma platformu. Hem backend servislerinde hem arayüzde çalıştım.",
        },
        wasla2: {
          title: "Waslatech WhatsApp API",
          description:
            "Birden fazla WhatsApp numarasını, otomatik mesajları ve sohbetleri yöneten bir ağ geçidi. Açılış sayfasını tasarlayıp geliştirdim, .NET ve Vue.js entegrasyonunda çalıştım.",
        },
        wasla: {
          title: "Waslatech Chrome Eklentisi",
          description:
            "WhatsApp Web kullanan işletmeler için üretkenlik araçları. Baştan sona ben geliştirdim: arayüz, betik enjeksiyonu, çeviri ve betikler arası iletişim.",
        },
        bazarat: {
          title: "Bazarat E-Ticaret",
          description:
            "Satıcı portalı ve mağaza arayüzü olan bir mağaza platformu. Modüler kod yapısı, mağaza SEO'su, Vue.js arayüzü ve Dapper ile veri erişimi üzerinde çalıştım.",
        },
      },
    },
    experience: {
      title: "Deneyim",
      items: {
        triplenso: {
          title: "Full Stack Geliştirici",
          company: "Triplenso",
          period: "2026'dan bugüne",
          duration: "",
          description:
            "Küçük bir ekiple yapay zekalı bir öğrenme platformu geliştiriyorum. Sesli öğretmen ve canlı tahtası, dokuz dil desteği, abonelikler ve yönetici analizleri üzerinde çalışıyor, yerel Android uygulamasını geliştiriyorum.",
        },
        freelance: {
          title: "Full Stack Geliştirici",
          company: "Serbest çalışma",
          period: "2025'ten bugüne",
          duration: "",
          description:
            "Müşteriler için içerik yönetim sistemlerinden çok dilli sitelere kadar web uygulamaları geliştiriyorum. Son çalışmalarım arasında Maragi Vakfı sitesi, Eczaiş ve Alsarh vize platformu var.",
        },
        script: {
          title: "Full Stack Geliştirici, Stajyer",
          company: "SCRIPT Teknoloji",
          period: "2025",
          duration: "1 ay",
          description:
            "Orta Doğu'ya yönelik Mawja platformunda Express.js, MongoDB, Next.js ve React ile tam zamanlı çalıştım.",
        },
        plutosoft: {
          title: "Junior Full Stack Geliştirici",
          company: "Plutosoft",
          period: "2022 ile 2024 arası",
          duration: "2+ yıl",
          description:
            "Yazılımdaki ilk işim. Bir ekip içinde C#, SQL ve Vue.js ile mesajlaşma, e-ticaret ve WhatsApp ürünlerinde çalıştım; gerçek teslim tarihlerinde güvenilir iş çıkarmayı öğrendim.",
        },
      },
    },
    education: {
      title: "Eğitim",
      degree: "Bilgisayar Mühendisliği Lisansı",
      university: "Fatih Sultan Mehmet Vakıf Üniversitesi",
      period: "2023 ile 2027 arası",
      description: "Profesyonel işimin yanında yazılım geliştirme, algoritmalar ve veri yapıları okuyorum.",
      visitUniversity: "Üniversiteyi ziyaret et",
    },
    interests: {
      title: "Şu sıralar keşfettiklerim",
      items: {
        ai: {
          title: "Yapay zeka",
          description: "İnsanların zaten kullandığı ürünlerin içinde ses, metin analizi ve otomasyon.",
        },
        architecture: {
          title: "Ölçeklenebilir mimari",
          description: "Sistemi kolay değiştirilebilir tutan temiz yapı ve tasarım desenleri.",
        },
        webdev: {
          title: "Daha iyi web deneyimleri",
          description: "Performans, SEO ve her dilde iyi çalışan arayüzler.",
        },
      },
    },
    contact: {
      title: "Projenizi konuşalım",
      subtitle: "Ne geliştirmek istediğinizi anlatın. Yeni projelere, iş fırsatlarına ve iş birliklerine açığım.",
      form: {
        name: "Adınız",
        email: "E-postanız",
        message: "Mesajınız",
        send: "WhatsApp ile gönder",
      },
      direct: "Veya bana doğrudan ulaşın",
      whatsapp: {
        template:
          "Merhaba Ahmad!\n\nİsim: {name}\nE-posta: {email}\n\nMesaj:\n{message}\n\nPortföy sitenizden gönderildi.",
      },
    },
  },
}

export type Language = keyof typeof translations
export type TranslationKey = keyof (typeof translations)["en"]
