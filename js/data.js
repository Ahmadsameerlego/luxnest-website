/**
 * LUXTNEST - Static Demo Data & Translation Dictionary
 * Architecture, Interior Design, Finishing & Turnkey Projects
 */

const LUXTNEST_DATA = {
  // Brand info
  brand: {
    name: "LUXTNEST",
    taglineEn: "Architecture & Interior Design Studio",
    taglineAr: "استوديو العمارة والتصميم الداخلي",
    phone: "+20 100 892 4710",
    email: "contact@luxtnest.com",
    addressEn: "Plot 142, Choueifat Zone, New Cairo, Egypt",
    addressAr: "قطعة ١٤٢، منطقة الشويفات، القاهرة الجديدة، مصر",
    workingHoursEn: "Sun - Thu: 9:00 AM - 6:00 PM",
    workingHoursAr: "الأحد - الخميس: ٩:٠٠ صباحاً - ٦:٠٠ مساءً",
    stats: [
      { number: 50, suffix: "+", labelEn: "Projects Completed", labelAr: "مشروع منجز" },
      { number: 8, suffix: "+", labelEn: "Years of Experience", labelAr: "سنوات خبرة" },
      { number: 35, suffix: "+", labelEn: "Completed Spaces", labelAr: "مساحة راقية" },
      { number: 15, suffix: "+", labelEn: "Professional Team Members", labelAr: "خبير ومتخصص" }
    ]
  },

  // CEO Spotlight Data
  ceo: {
    nameEn: "Arch. Nada Mahmoud",
    nameAr: "م. ندا محمود",
    roleEn: "Chief Executive Officer & Founder",
    roleAr: "الرئيس التنفيذي والمؤسس",
    quoteEn: "Architecture is not merely about constructing walls; it is about sculpting human experiences, honoring natural light, and creating spaces that inspire for generations.",
    quoteAr: "العمارة ليست مجرد تشييد للجدران؛ بل هي صياغة لتجارب إنسانية فريدة، واحترام الضوء الطبيعي، وابتكار مساحات تُلهم وتدوم للأجيال.",
    bioEn: "With over a decade of experience driving spatial innovation, Arch. Nada Mahmoud founded LUXTNEST with a philosophy centered on uncompromised quality, architectural clarity, and holistic turnkey execution. Under her leadership, the studio has redefined luxury living across Cairo and Egypt's premier developments.",
    bioAr: "مع أكثر من عقد من الخبرة في قيادة الابتكار المعماري، أسست المهندسة ندا محمود استوديو LUXTNEST برؤية ترتكز على الجودة التي لا تقبل المساومة، النقاء المعماري، والتنفيذ الميداني الشامل. وتحت قيادتها، أعاد الاستوديو تعريف الفخامة السكنية والتجارية في أرقى مناطق القاهرة ومصر.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=1000"
  },

  // Services detailed info
  services: [
    {
      id: "architectural-design",
      number: "01",
      titleEn: "Architectural Design",
      titleAr: "التصميم المعماري",
      subtitleEn: "Form meets purpose through structural clarity and timeless elegance.",
      subtitleAr: "صياغة المفهوم المعماري برؤية تجمع بين الجمال والوظيفة.",
      descEn: "We create distinctive architectural statements tailored to environment, light, and lifestyle. From master planning to facade detail, every line is drawn with intent.",
      descAr: "نبتكر بصمات معمارية فريدة متناغمة مع البيئة والضوء وطبيعة الحياة. من المخططات الشاملة إلى أدق تفاصيل الواجهات، كل خط يُرسم بهدف ورؤية.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
      deliverablesEn: [
        "Concept Development & Vision",
        "Master Space Planning",
        "3D Architectural Visualizations",
        "Facade & Elevation Design",
        "Technical Working Drawings & Specs"
      ],
      deliverablesAr: [
        "تطوير المفهوم والرؤية المعمارية",
        "التخطيط الهندسي الشامل للمساحات",
        "الإظهار المعماري ثلاثي الأبعاد 3D",
        "تصميم الواجهات الخارجية والارتفاعات",
        "الرسومات التنفيذية والمواصفات الفنية"
      ]
    },
    {
      id: "interior-design",
      number: "02",
      titleEn: "Interior Design",
      titleAr: "التصميم الداخلي",
      subtitleEn: "Tactile warmth, calibrated spatial flow, and tailored elegance.",
      subtitleAr: "تناغم المواد والتوزيع الفراغي المتقن لتجربة سكنية استثنائية.",
      descEn: "Interiors crafted around identity. We combine bespoke furniture concepting, lighting choreography, and curated materials to elevate how spaces feel and function.",
      descAr: "تصاميم داخلية تُصاغ حول شخصيتك. نجمع بين الأثاث المصمم خصيصاً، توزيع الإضاءة المدروس، واختيار الخامات الراقية لمنح المكان روحه الفريدة.",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
      deliverablesEn: [
        "Spatial Layout & Flow Optimization",
        "Material & Moodboard Curation",
        "Bespoke Furniture & Joinery Design",
        "Architectural Lighting Design",
        "Photorealistic Renderings & Walkthroughs"
      ],
      deliverablesAr: [
        "تخطيط وتوزيع الحركة داخل الفراغ",
        "لوحات المواد والأجواء العامة (Moodboards)",
        "تصميم الأثاث والأنظمة الخشبية الخاصة",
        "تصميم الإضاءة المعمارية والديكورية",
        "عرض صور وفيديوهات ثلاثية الأبعاد واقعية"
      ]
    },
    {
      id: "decoration-finishing",
      number: "03",
      titleEn: "Decoration & Finishing",
      titleAr: "الديكور والتشطيبات",
      subtitleEn: "Precision execution of textures, bespoke joinery, and fine craft.",
      subtitleAr: "تنفيذ دقيق للأنسجة والخامات وأرقى أعمال التشطيب الفاخر.",
      descEn: "Where drawings translate into immaculate craftsmanship. We handle marble selection, wall finishes, ceiling accents, custom woodwork, and art placement with zero compromise.",
      descAr: "ترجمة المخططات إلى واقع متقن لا تشوبه شائبة. نتولى توريد وتركيب الرخام، دهانات الديكور، الأسقف، الأعمال الخشبية، وتنسيق التحف بكل دقة.",
      image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200",
      deliverablesEn: [
        "Premium Flooring & Marble Selection",
        "Custom Wall Finishes & Textures",
        "Bespoke Millwork & Wall Paneling",
        "Custom Ceilings & Lighting Integration",
        "Curated FF&E (Furniture, Fixtures & Accessories)"
      ],
      deliverablesAr: [
        "توريد وتركيب الرخام والأرضيات الفاخرة",
        "الدهانات والتقنيات الجدارية الخاصة",
        "التجليدات الخشبية والديكورات الثابتة",
        "الأسقف المعلقة وأنظمة الإضاءة المخفية",
        "تنسيق الفرش والأكسسوارات والديكور النهائي"
      ]
    },
    {
      id: "turnkey-projects",
      number: "04",
      titleEn: "Turnkey Projects",
      titleAr: "مشاريع التسليم على المفتاح",
      subtitleEn: "Seamless end-to-end realization from empty shell to keys in hand.",
      subtitleAr: "إدارة تنفيذية شاملة من الطوب الأحمر حتى تسليم المفتاح.",
      descEn: "Complete peace of mind. We take full single-point responsibility for architectural planning, site engineering, procurement, contractor coordination, and final handover.",
      descAr: "راحة بال تامة وشفافية كاملة. نتحمل المسؤولية الكاملة بدءاً من التخطيط والمشتريات وحتى الإشراف التنفيذي والملاحظات النهائية والتسليم الفعلي.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200",
      deliverablesEn: [
        "Full Project Management & Supervision",
        "Global & Local Material Procurement",
        "Site Contracting & On-site Engineering",
        "Strict Budget & Timeline Control",
        "Final Move-in Handover & Quality Guarantee"
      ],
      deliverablesAr: [
        "الإدارة الكاملة والإشراف الهندسي الميداني",
        "إدارة المشتريات والتوريدات المحلية والدولية",
        "أعمال المقاولات والتنفيذ الموقع المباشر",
        "الالتزام الصارم بالجدول الزمني والميزانية",
        "التسليم النهائي وضمان الجودة الشامل"
      ]
    }
  ],

  // Projects list
  projects: [
    {
      id: "villa-noura",
      nameEn: "Villa Noura",
      nameAr: "فيلا نورا",
      categoryEn: "Residential",
      categoryAr: "سكني فاخر",
      categoryKey: "residential",
      locationEn: "New Cairo, Egypt",
      locationAr: "القاهرة الجديدة، مصر",
      area: "650 m²",
      scopeEn: "Architecture + Interior + Turnkey",
      scopeAr: "عمارة + تصميم داخلي + تسليم مفتاح",
      year: "2025",
      clientEn: "Private Residence",
      clientAr: "عميل خاص",
      heroImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600",
      thumbnail: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1000",
      featured: true,
      taglineEn: "A sanctuary of natural light, muted stones, and warm architectural lines.",
      taglineAr: "ملاذ هادئ يعتمد على الضوء الطبيعي والرخام الدافئ والخطوط المعمارية النقية.",
      overviewEn: "Villa Noura was conceived around the interaction between internal sanctuary and lush exterior courtyards. High ceilings, panoramic glass walls, and a monochromatic marble palette establish a serene luxury aesthetic.",
      overviewAr: "صُممت فيلا نورا لتخلق توازناً مثاليًا بين خصوصية الداخل وجمال الفناء الخارجي. أسقف مرتفعة، واجهات زجاجية بانورامية، وألواح رخام طبيعي تُضفي فخامة عصرية ورقية هادئًا.",
      conceptEn: "The structural concept isolates quiet retreat zones while opening up common entertainment spaces. Travertine marble, brushed gold bronze hardware, and smoked oak paneling form the tactile backbone.",
      conceptAr: "فكرة التصميم تعتمد على الفصل الذكي بين مناطق الراحة العائلية واستقبال الضيوف، مع توظيف خامات الترافيرتين العاجي والخشب الجوز الداكن ولمسات البرونز المطفأ.",
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Living Salon & Double Height Atrium",
          titleAr: "الصالون الرئيسي و البهو مرتفع الأسقف"
        },
        {
          url: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Formal Dining Suite",
          titleAr: "غرفة الطعام الرئيسية"
        },
        {
          url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Master Suite & Reading Lounge",
          titleAr: "جناح النوم الرئيسي وركن القراءة"
        },
        {
          url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Architectural Kitchen & Island",
          titleAr: "المطبخ الحديث ورخام الإيلاند"
        },
        {
          url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Private Swimming Pool & Deck",
          titleAr: "حمام السباحة والفناء الخارجي"
        }
      ],
      materialsEn: ["Calacatta Gold Marble", "Smoked Oak Wood", "Champagne Anodized Aluminum", "Textured Cream Linen", "Bespoke Architectural Lighting"],
      materialsAr: ["رخام كالكاتا ذهبي", "خشب أركتيك جوز داكن", "ألومنيوم برونزي شامبين", "كتان عاجي بارز", "إضاءة معمارية مدمجة"]
    },
    {
      id: "modern-residence",
      nameEn: "Modern Residence",
      nameAr: "المنزل العصري",
      categoryEn: "Residential",
      categoryAr: "سكني",
      categoryKey: "residential",
      locationEn: "New Cairo, Egypt",
      locationAr: "القاهرة الجديدة، مصر",
      area: "520 m²",
      scopeEn: "Interior Design & Finishing",
      scopeAr: "تصميم داخلي وتشطيبات",
      year: "2024",
      clientEn: "Private Villa Owner",
      clientAr: "مالك خاص",
      heroImage: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1600",
      thumbnail: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1000",
      featured: true,
      taglineEn: "Bold minimal geometry tailored for modern urban living.",
      taglineAr: "هندسة معمارية جريئة وتصميم نقي يناسب نمط الحياة العصري.",
      overviewEn: "Designed for a young family, this residence merges high-performance acoustics with concealed architectural lighting and minimalist warm wooden surfaces.",
      overviewAr: "تصميم صُمم لأسرة عصرية، يجمع بين عزل الصوت العالي والإضاءة المعمارية المخفية مع أسطح خشبية دافئة وتوزيع هندسي متزن.",
      conceptEn: "Open living space flowing into a private terrace. Minimal trims, recessed linear shadows, and concealed doors create clean geometric sightlines.",
      conceptAr: "مساحة معيشة مفتوحة تتدفق نحو التراس الخارجي. أبواب مخفية وخطوط إضاءة غاطسة لمنح رؤية هندسية مريحة وأنيقة.",
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Main Living Lounge",
          titleAr: "غرفة المعيشة الرئيسية"
        },
        {
          url: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Courtyard View",
          titleAr: "إطلالة الحديقة"
        },
        {
          url: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Master Bath Oasis",
          titleAr: "حمام الجناح الرئيسي"
        }
      ],
      materialsEn: ["Grey Travertine", "Natural Walnut", "Matte Black Steel", "Soft Wool Textiles"],
      materialsAr: ["رخام ترافيرتين رمادي", "خشب جوز طبيعي", "حديد أسود مطفي", "أنسجة صوف ناعمة"]
    },
    {
      id: "the-residence-mansoura",
      nameEn: "The Residence",
      nameAr: "ذا ريزيدنس المنصورة",
      categoryEn: "Luxury Residential",
      categoryAr: "سكني فاخر جداً",
      categoryKey: "residential",
      locationEn: "Mansoura, Egypt",
      locationAr: "المنصورة، مصر",
      area: "850 m²",
      scopeEn: "Architectural & Interior Design",
      scopeAr: "تصميم معماري وداخلي كامل",
      year: "2024",
      clientEn: "Private Family Estate",
      clientAr: "قصر عائلي خاص",
      heroImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1600",
      thumbnail: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1000",
      featured: true,
      taglineEn: "Grandeur without ostentation; timeless stonework and landscape integration.",
      taglineAr: "فخامة رصينة وأعمال حجرية خالدة تندمج مع الحدائق المحيطة.",
      overviewEn: "A grand private residence overlooking greenery. Crafted using local stone, water features, and custom sculptural staircase details.",
      overviewAr: "قصر خاص بإطلالات خلابة على المساحات الخضراء، يعتمد على الأحجار الطبيعية، المسطحات المائية، وسلم حلزوني ديكوري مبهر.",
      conceptEn: "Classic proportioning reinterpreted in a contemporary language. Huge floor-to-ceiling glass panels connect indoors to reflecting pools.",
      conceptAr: "نسب معمارية كلاسيكية معادة الصياغة بلغة عصرية. زجاج من الأرض إلى السقف يربط الداخل بالبحيرات الصناعية.",
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Facade & Pool Mirror",
          titleAr: "الواجهة الخارجية وانعكاس الماء"
        },
        {
          url: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Grand Entrance Foyer",
          titleAr: "مدخل القصر الرئيسي"
        }
      ],
      materialsEn: ["Egyptian Limestone", "Statuario Marble", "Teak Wood", "Brass Details"],
      materialsAr: ["حجر جيري مصري", "رخام ستاتواريو", "خشب التيك", "تفاصيل نحاسية"]
    },
    {
      id: "nest-office",
      nameEn: "NEST Office HQ",
      nameAr: "مقر شركة نيست",
      categoryEn: "Commercial",
      categoryAr: "تجاري وإداري",
      categoryKey: "commercial",
      locationEn: "Cairo, Egypt",
      locationAr: "القاهرة، مصر",
      area: "400 m²",
      scopeEn: "Turnkey Execution",
      scopeAr: "تنفيذ وتجهيز كامل",
      year: "2025",
      clientEn: "Investment Group",
      clientAr: "مجموعة استثمارية",
      heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600",
      thumbnail: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000",
      featured: true,
      taglineEn: "An inspiring executive workplace designed to elevate productivity and brand presence.",
      taglineAr: "مساحة عمل تنفيذية ملهمة تعزز الإنتاجية وتعكس قيمة العلامة التجارية.",
      overviewEn: "High-end corporate office combining acoustic privacy pods, executive boardrooms with integrated smart technology, and warm lounge areas.",
      overviewAr: "مكتب إداري فاخر يدمج بين كبائن الاجتماعات المعزولة صوتياً، قاعات مجلس الإدارة التقنية، والمناطق الترفيهية المريحة.",
      conceptEn: "Sophisticated darkness contrasted with bronze acoustic panels and ergonomic Italian furnishings.",
      conceptAr: "أجواء دافئة وفاخرة تناغم بين الألوان الداكنة، ألواح الصوت البرونزية، والأثاث الإيطالي المريح.",
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Reception & Lounge",
          titleAr: "الاستقبال والاستراحة"
        },
        {
          url: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Executive Boardroom",
          titleAr: "قاعة الاجتماعات الكبرى"
        }
      ],
      materialsEn: ["Acoustic Felt", "Smoked Glass", "Dark Oak", "Brushed Bronze"],
      materialsAr: ["عازل صوتي فخم", "زجاج مدخن", "خشب بلوط داكن", "برونز مطفي"]
    },
    {
      id: "palm-house",
      nameEn: "Palm House Villa",
      nameAr: "فيلا النخيل",
      categoryEn: "Residential",
      categoryAr: "سكني ساحلي",
      categoryKey: "residential",
      locationEn: "North Coast, Egypt",
      locationAr: "الساحل الشمالي، مصر",
      area: "580 m²",
      scopeEn: "Turnkey Architecture & Interior",
      scopeAr: "تنفيذ واستلام مفتاح",
      year: "2023",
      clientEn: "Private Client",
      clientAr: "عميل خاص",
      heroImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1600",
      thumbnail: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000",
      featured: false,
      taglineEn: "Coastal luxury defined by organic textures and open breezes.",
      taglineAr: "فخامة ساحلية تتميز بالأنسجة الطبيعية والهواء الطلق.",
      overviewEn: "Summer beachfront estate using weather-resistant whitewashed walls, microcement floors, and custom teak pergolas.",
      overviewAr: "فيلا صيفية شاطئية تعتمد على الجدران العاجية المقاومة للطقس، أرضيات المايكروسيمينت، وبرجولات الخشب التيك.",
      conceptEn: "Indoor-outdoor fluid boundary with sunken lounges around a infinity pool.",
      conceptAr: "تداخل تام بين الداخل والخارج مع جلسات منخفضة حول حمام السباحة الممتد.",
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Pool & Ocean View",
          titleAr: "حمام السباحة والإطلالة"
        }
      ],
      materialsEn: ["White Microcement", "Natural Teak", "Bleached Linen", "Sandstone"],
      materialsAr: ["مايكروسيمينت أبيض", "خشب تيك طبيعي", "كتان فاتح", "حجر رملي"]
    },
    {
      id: "minimal-villa",
      nameEn: "Minimal Villa",
      nameAr: "الفيلا المينيمال",
      categoryEn: "Turnkey",
      categoryAr: "تسليم مفتاح",
      categoryKey: "turnkey",
      locationEn: "New Cairo, Egypt",
      locationAr: "القاهرة الجديدة، مصر",
      area: "710 m²",
      scopeEn: "Full Turnkey Finishing",
      scopeAr: "تشطيب متكامل تسليم مفتاح",
      year: "2024",
      clientEn: "Private Owner",
      clientAr: "مالك خاص",
      heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600",
      thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000",
      featured: false,
      taglineEn: "Reduction to essential beauty, high precision finishing.",
      taglineAr: "التركيز على الجوهر النقي مع تشطيبات عالية الدقة.",
      overviewEn: "Minimalist villa where lighting strips and monolithic marble slabs dictate the architectural mood.",
      overviewAr: "فيلا بتصميم تبسيطي حيث تشكل خطوط الإضاءة وألواح الرخام العملاقة هوية المكان المعمارية.",
      conceptEn: "Clean planes, hidden doors, flush baseboards, and integrated AC slot diffusers.",
      conceptAr: "مسطحات نقية، أبواب مخفية، نعلات غاطسة، ومخارج تكييف مدمجة مخفية.",
      gallery: [
        {
          url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200",
          titleEn: "Minimalist Lounge",
          titleAr: "الصالة المينيمال"
        }
      ],
      materialsEn: ["Nero Marquina", "Satin Aluminum", "Custom White Lacquer"],
      materialsAr: ["رخام نيرو ماركينا", "ألومنيوم ساتان", "أبواب لاكيه عاجي"]
    }
  ],

  // About page info & leadership team
  about: {
    heroHeadingEn: "Built around people.\nDesigned around place.",
    heroHeadingAr: "بُنيت للإنسان.\nوصُممت لتلائم المكان.",
    storyEn: "Founded with a vision to merge architectural rigor with refined interior craftsmanship, LUXTNEST has emerged as a premier studio in Cairo. We believe that true luxury lies not in clutter, but in proportions, natural light, noble materials, and flawless execution.",
    storyAr: "تأسست LUXTNEST برؤية تدمج الدقة المعمارية مع أعلى درجات الحرفية في التصميم الداخلي، لتصبح واحدة من أبرز الاستوديوهات في مصر. نؤمن بأن الفخامة الحقيقية لا تكمن في الزحام، بل في النسب المعمارية الهادئة، الضوء الطبيعي، المواد النبيلة، والتنفيذ الخالي من العيوب.",
    philosophyEn: "Every space holds a story waiting to be expressed. Our process begins with active listening—understanding how our clients live, move, and feel within a space—before translating those requirements into sculptural architecture and tactile interiors.",
    philosophyAr: "كل مساحة تحمل قصة تنتظر التعبير عنها. تبدأ رحلتنا بالاستماع العميق وفهم أسلوب حياة العميل وحركته ومشاعره داخل الفراغ، قبل تحويل هذه المتطلبات إلى معمار منحوت وتصاميم ملموسة.",
    howWeWorkEn: "From initial napkin sketches to full turnkey handover, LUXTNEST operates with complete single-point accountability. Our clients enjoy a transparent journey with precise 3D pre-visualizations, strict budget tracking, and hands-on site management.",
    howWeWorkAr: "من المخطط الأول حتى تسليم المفتاح، نعمل بمسؤولية كاملة ومباشرة. يحظى عملاؤنا برحلة شفافة تشمل إظهاراً ثلاثي الأبعاد دقيقاً، متابعة صارمة للميزانية، وإشرافاً هندسياً ميدانياً مستمراً.",
    
    // Timeline steps
    timeline: [
      { year: "2018", titleEn: "Founded by Arch. Nada Mahmoud", titleAr: "التأسيس بواسطة م. ندا محمود", descEn: "Established in Cairo as a bespoke architectural consultancy.", descAr: "تأسيس الاستوديو في القاهرة للاستشارات المعمارية والهندسية الراقية." },
      { year: "2020", titleEn: "Expanded Interior Design", titleAr: "التوسع في التصميم الداخلي", descEn: "Launched dedicated interior design & bespoke joinery workshop division.", descAr: "إطلاق قسم متكامل للتصميم الداخلي والأعمال الخشبية والديكور." },
      { year: "2022", titleEn: "Turnkey Contracting", titleAr: "التسليم على المفتاح", descEn: "Integrated complete site execution and project management capabilities.", descAr: "إضافة خدمة المقاولات المتكاملة والتنفيذ الهندسي للتسليم على المفتاح." },
      { year: "2025", titleEn: "50+ Landmark Spaces", titleAr: "أكثر من ٥٠ مشروعاً بارزاً", descEn: "Celebrated over 50 completed high-end residential and commercial projects.", descAr: "الاحتفال بإنجاز أكثر من ٥٠ مشروعاً سكنياً وتجارياً راقياً." }
    ],

    // Values
    values: [
      {
        titleEn: "Architectural Intent",
        titleAr: "الهدف المعماري",
        descEn: "Every line and volume is purposefully created to balance beauty and functionality.",
        descAr: "كل خط وحجم يُصمم بقصد واضح ليوازن بين الجمال الوظيفي والأناقة."
      },
      {
        titleEn: "Uncompromised Quality",
        titleAr: "جودة بلا مساومة",
        descEn: "From marble grain selection to hidden electrical joinery, detail is our signature.",
        descAr: "من عروق الرخام حتى تفاصيل الكهرباء المخفية، التقاليد الهندسية هي توقيعنا."
      },
      {
        titleEn: "Turnkey Simplicity",
        titleAr: "سهولة التسليم",
        descEn: "We take the complexity out of building and finishing so you enjoy the transformation.",
        descAr: "نحمل عنك تعقيدات التنفيذ والموقع لتعيش رحلة تحويل منزلك بكل راحة."
      },
      {
        titleEn: "Timeless Aesthetics",
        titleAr: "جماليات عابرة للزمن",
        descEn: "Designs structured to age gracefully over decades without losing their character.",
        descAr: "تصاميم تُصاغ لتبقى راقية وجذابة عبر عقود دون أن تفقد قيمتها."
      }
    ],

    // Team members
    team: [
      {
        nameEn: "Arch. Nada Mahmoud",
        nameAr: "م. ندا محمود",
        roleEn: "Chief Executive Officer & Founder",
        roleAr: "الرئيس التنفيذي والمؤسس",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800"
      },
      {
        nameEn: "Eng. Karim El-Sayed",
        nameAr: "م. كريم السيد",
        roleEn: "Principal Architect",
        roleAr: "الرئيس المعماري",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800"
      },
      {
        nameEn: "Eng. Tarek Hassan",
        nameAr: "م. طارق حسن",
        roleEn: "Head of Turnkey Operations",
        roleAr: "رئيس قطاع التنفيذ والمقاولات",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },

  // Translation UI Strings
  translations: {
    en: {
      navHome: "Home",
      navAbout: "About",
      navServices: "Services",
      navProjects: "Projects",
      navContact: "Contact",
      letsTalk: "Let's Talk",
      exploreProjects: "Explore Our Projects",
      startProject: "Start a Project",
      whoWeAre: "WHO WE ARE",
      ceoStatementTag: "CEO & FOUNDER VISION",
      introTitle: "Architecture with intention.\nInteriors with identity.",
      introDesc: "LUXTNEST is a premier architecture, interior design, and turnkey contracting studio based in Cairo. We translate bold vision into liveable architectural luxury.",
      viewOurStory: "View Our Story",
      ourServices: "OUR SERVICES",
      servicesSubtitle: "Comprehensive spatial solutions, from blank site to final styling.",
      featuredProjectsTitle: "FEATURED PROJECTS",
      featuredProjectsSub: "A curated selection of our recent architectural and interior achievements.",
      viewAllProjects: "View All Projects",
      ourProcessTitle: "OUR PROCESS",
      processSub: "How we guide your journey from initial concept to key handover.",
      processSteps: [
        { num: "01", title: "Discover", desc: "Understanding client vision, lifestyle, site conditions & project scope." },
        { num: "02", title: "Design", desc: "Crafting spatial plans, 3D renderings, material selection & budget modeling." },
        { num: "03", title: "Build", desc: "Engineering site execution, contractor management, procurement & quality control." },
        { num: "04", title: "Deliver", desc: "Final inspection, furniture placement, styling, and key handover." }
      ],
      numbersTitle: "LUXTNEST BY THE NUMBERS",
      ctaSectionTitle: "Let's create a space that feels like yours.",
      ctaSectionBtn: "Start a Conversation",
      footerDesc: "Architecture, interiors and turnkey execution crafted around the way you live, work and experience space.",
      quickLinks: "Quick Links",
      contactInfo: "Contact Info",
      rightsReserved: "All Rights Reserved.",
      
      // Projects page
      all: "All",
      residential: "Residential",
      commercial: "Commercial",
      turnkey: "Turnkey",
      filterProjects: "Filter by category:",
      viewProject: "View Project",

      // Contact Page
      contactHeroTitle: "Have a project in mind?",
      contactHeroSub: "Let's discuss your architectural vision or interior transformation.",
      formName: "Your Full Name",
      formPhone: "Phone Number",
      formEmail: "Email Address",
      formProjectType: "Project Type",
      formBudget: "Estimated Budget (EGP / USD)",
      formMessage: "Tell us about your project...",
      formSubmit: "Send Inquiry",
      formSuccessMsg: "Thank you! Your inquiry has been sent successfully. Our team will contact you shortly.",

      // Project details
      projectOverview: "Project Overview",
      projectInfo: "Project Information",
      client: "Client",
      location: "Location",
      area: "Area",
      scope: "Scope",
      year: "Year",
      conceptTitle: "The Concept & Design Strategy",
      galleryTitle: "Gallery & Spaces",
      materialsTitle: "Material Palette & Textures",
      nextProject: "Next Project"
    },

    ar: {
      navHome: "الرئيسية",
      navAbout: "عن الشركة",
      navServices: "خدماتنا",
      navProjects: "مشاريعنا",
      navContact: "تواصل معنا",
      letsTalk: "ابتدى مشروعك",
      exploreProjects: "استكشف مشاريعنا",
      startProject: "ابدأ مشروعك معنا",
      whoWeAre: "من نحن",
      ceoStatementTag: "رؤية الرئيس التنفيذي والمؤسس",
      introTitle: "عمارة برؤية هادفة.\nوتصاميم ذات هوية فريدة.",
      introDesc: "LUXTNEST هو استوديو رائد في العمارة والتصميم الداخلي والتنفيذ الكامل بالكامل (تسليم مفتاح) في القاهرة. نحول الرؤى الجريئة إلى فخامة معمارية قابلة للعيش.",
      viewOurStory: "شاهد قصتنا",
      ourServices: "خدماتنا المتميزة",
      servicesSubtitle: "حلول هندسية وفراغية متكاملة من الموقع الخالي حتى أرقى التشطيبات.",
      featuredProjectsTitle: "مشاريع مميزة",
      featuredProjectsSub: "مجموعة مختارة من أحدث إنجازاتنا المعمارية والتصميمية.",
      viewAllProjects: "عرض جميع المشاريع",
      ourProcessTitle: "مراحل العمل",
      processSub: "كيف ندير رحلة مشروعك من المخطط الأولي حتى تسليم المفتاح.",
      processSteps: [
        { num: "01", title: "الاكتشاف والدراسة", desc: "فهم رؤية العميل، أسلوب حياته، طبيعة الموقع، والمتطلبات الهندسية." },
        { num: "02", title: "التصميم والرؤية", desc: "إعداد المخططات المعمارية، الصور ثلاثية الأبعاد 3D، ولوحات المواد والميزانية." },
        { num: "03", title: "التنفيذ والبناء", desc: "الإشراف الهندسي الميداني، إدارة التوريدات، وجودة التشطيب في الموقع." },
        { num: "04", title: "التسليم والديكور", desc: "المعاينة النهائية، تنسيق الفرش والديكور، وتسليم المفتاح بالكامل." }
      ],
      numbersTitle: "أرقام تتحدث عن LUXTNEST",
      ctaSectionTitle: "دعنا نبتكر مساحة تعبر عنك وتليق بك.",
      ctaSectionBtn: "ابدأ النقاش معنا",
      footerDesc: "تصميم معماري وداخلي وتنفيذ بالكامل مُصمم حول طريقة عيشك وعملك واستجابتك للمكان.",
      quickLinks: "روابط سريعة",
      contactInfo: "معلومات التواصل",
      rightsReserved: "جميع الحقوق محفوظة.",

      // Projects page
      all: "الكل",
      residential: "سكني",
      commercial: "تجاري",
      turnkey: "تسليم مفتاح",
      filterProjects: "التصنيف حسب:",
      viewProject: "عرض التفاصيل",

      // Contact Page
      contactHeroTitle: "هل لديك مشروع جديد؟",
      contactHeroSub: "يسعدنا مناقشة رؤيتك المعمارية أو تحويل مساحتك السكنية والتجارية.",
      formName: "الاسم بالكامل",
      formPhone: "رقم الهاتف",
      formEmail: "البريد الإلكتروني",
      formProjectType: "نوع المشروع",
      formBudget: "الميزانية التقديرية",
      formMessage: "حدثنا عن تفاصيل مشروعك...",
      formSubmit: "إرسال الطلب",
      formSuccessMsg: "شكراً لك! تم إرسال طلبك بنجاح. سيتواصل معك فريقنا الهندسي في أقرب وقت.",

      // Project details
      projectOverview: "نظرة عامة على المشروع",
      projectInfo: "بطاقة المشروع",
      client: "العميل",
      location: "الموقع",
      area: "المساحة",
      scope: "نطاق العمل",
      year: "سنة التنفيذ",
      conceptTitle: "فكرة التصميم والاستراتيجية المعمارية",
      galleryTitle: "معرض الصور والمساحات",
      materialsTitle: "لوحة الخامات والألوان",
      nextProject: "المشروع التالي"
    }
  }
};
