const menuButton = document.querySelector(".mobile-menu-btn");
const menu = document.querySelector("[data-menu]");

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const navLinks = document.querySelectorAll(".nav-link");
const sections = [...navLinks]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function setActiveNav() {
  const offset = window.scrollY + 160;
  let activeId = "home";

  sections.forEach((section) => {
    if (section.offsetTop <= offset) activeId = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
  });
}

window.addEventListener("scroll", setActiveNav, { passive: true });
setActiveNav();

/* =========================================================
   MULTILINGUAL SYSTEM
   Auto-detects browser language: English, French, Arabic, Spanish
   User can override using the language buttons.
   ========================================================= */

const SUPPORTED_LANGS = ["en", "fr", "ar", "es"];
const WHATSAPP_NUMBER = "212772319273";

const translations = {
  en: {
    metaTitle: "Gloww Laser Studio — Tangier Beauty & Laser Booking",
    metaDescription: "Gloww Laser Studio in Tangier. A soft, premium beauty website with WhatsApp booking for laser hair removal and glow treatments.",
    skip: "Skip to booking",
    nav: ["Home", "About", "Services", "Booking"],
    bookNow: "BOOK NOW",
    hero: {
      title1: "Reveal Your",
      title2: "Glow",
      title3: "Naturally",
      description: "Laser beauty care in Tangier for smooth skin, soft confidence, and that clean glow energy.",
      proofStrong: "Real results",
      proofText: "smooth skin lovers",
      cta: "Book Your Glow",
      note: "Laser care • soft skin • daily confidence",
      chips: ["Laser Care", "Glow Routine", "WhatsApp Booking"],
      quoteLabel: "GLOWW NOTE",
      quoteTitle: "Soft skin. Clean glow. Main-character energy.",
      quoteText: "Smooth, fresh, and naturally cute — book your glow moment."
    },
    about: {
      kicker: "Gloww Laser Studio",
      title: "Designed for girls who want smooth skin without the stress.",
      text: "Gloww is a Tangier-based laser studio focused on laser hair removal, visible results, and a soft beauty experience from the first message to the final glow.",
      cards: [
        ["Laser hair removal, but make it soft.", "No cold clinic feeling. The visual direction is warm, feminine, glowy, and made to feel safe before the client even books."],
        ["Real results", "Clear message, simple booking, and confidence-first presentation."],
        ["Best prices", "Pricing can be confirmed directly through WhatsApp for each area or package."]
      ]
    },
    services: {
      kicker: "Services",
      title: "Choose your glow session",
      text: "Service cards are ready for real business use. You can keep them general or update them later with exact prices.",
      mostRequested: "Most requested",
      bookThis: "Book this",
      askWhatsapp: "Ask on WhatsApp",
      cards: [
        ["Laser Hair Removal", "For smooth, low-maintenance skin with a clean, confident finish."],
        ["Full Body Laser", "A complete glow-up session for clients who want the full smooth-skin ritual."],
        ["Face Laser", "Soft, precise care for delicate areas with a beauty-first experience."],
        ["Underarms Laser", "Quick, clean, and perfect for everyday freshness and confidence."],
        ["Bikini Laser", "Private, gentle, and handled with comfort-focused communication."],
        ["Not sure what to book?", "Send a WhatsApp message and Gloww can guide you to the right session."]
      ],
      options: {
        "Laser Hair Removal": "Laser Hair Removal",
        "Full Body Laser": "Full Body Laser",
        "Face Laser": "Face Laser",
        "Underarms Laser": "Underarms Laser",
        "Bikini Laser": "Bikini Laser",
        "Consultation / Price Info": "Consultation / Price Info"
      }
    },
    process: {
      kicker: "The Gloww Flow",
      title: "From Instagram discovery to confirmed appointment.",
      text: "The whole website is built to turn attention into WhatsApp bookings without making the client think too much.",
      steps: [
        ["Pick your service", "Laser area, package, or consultation."],
        ["Choose date & time", "Quick form, no complicated account."],
        ["Confirm on WhatsApp", "Message opens already formatted."],
        ["Arrive & glow", "Nejma, Tangier — easy to find."]
      ]
    },
    booking: {
      kicker: "WhatsApp Booking",
      title: "Book your appointment in one soft click.",
      text: "Fill the form and it will open WhatsApp with a clean appointment message ready to send to Gloww.",
      whatsapp: "WhatsApp",
      location: "Location",
      locationText: "Nejma, Tangier"
    },
    form: {
      name: "Your name",
      phone: "Phone",
      service: "Service",
      date: "Preferred date",
      time: "Preferred time",
      notes: "Notes",
      namePlaceholder: "ex: Sara",
      phonePlaceholder: "ex: 06 00 00 00 00",
      notesPlaceholder: "Tell us the area, package, or any question...",
      submit: "Confirm on WhatsApp",
      note: "No payment here — this only prepares your WhatsApp booking message."
    },
    location: {
      kicker: "Find Gloww",
      title: "Nejma, Tangier — close to Supermarché Sabrine.",
      text: "Make the final confirmation on WhatsApp, then use the location button to arrive easily.",
      button: "Open location"
    },
    faq: {
      kicker: "Questions",
      title: "Soft answers before they book.",
      items: [
        ["How do I book?", "Choose a service, date, and time in the booking form. Then confirm the generated message on WhatsApp."],
        ["Can I ask for prices first?", "Yes. Choose “Consultation / Price Info” in the form and send your question through WhatsApp."],
        ["Where is Gloww located?", "Gloww is in Nejma, Tangier, near Supermarché Sabrine."],
        ["Is this website portfolio-ready?", "Yes. The design, booking flow, content structure, and responsive layout are all built like a real client project."]
      ]
    },
    footerText: "Laser beauty care with a soft glow experience.",
    whatsapp: {
      greeting: "Hello Gloww, I want to book an appointment ✨",
      labels: ["Name", "Phone", "Service", "Preferred date", "Preferred time", "Notes", "Location"],
      noNotes: "No extra notes",
      location: "Gloww Laser Studio, Nejma, Tangier"
    }
  },

  fr: {
    metaTitle: "Gloww Laser Studio — Réservation beauté & laser à Tanger",
    metaDescription: "Gloww Laser Studio à Tanger. Un site beauté premium avec réservation WhatsApp pour l’épilation laser et les soins glow.",
    skip: "Aller à la réservation",
    nav: ["Accueil", "À propos", "Services", "Réservation"],
    bookNow: "RÉSERVER",
    hero: {
      title1: "Révèle ton",
      title2: "Glow",
      title3: "Naturel",
      description: "Beauté laser à Tanger pour une peau douce, une confiance légère et une énergie clean glow.",
      proofStrong: "Résultats réels",
      proofText: "clientes qui aiment leur peau",
      cta: "Réserver mon Glow",
      note: "Laser • peau douce • confiance au quotidien",
      chips: ["Soin Laser", "Routine Glow", "Réservation WhatsApp"],
      quoteLabel: "NOTE GLOWW",
      quoteTitle: "Peau douce. Glow clean. Énergie main character.",
      quoteText: "Douce, fraîche et naturellement cute — réserve ton moment glow."
    },
    about: {
      kicker: "Gloww Laser Studio",
      title: "Pensé pour les filles qui veulent une peau douce sans stress.",
      text: "Gloww est un studio laser à Tanger, centré sur l’épilation laser, les résultats visibles et une expérience beauté douce du premier message au dernier glow.",
      cards: [
        ["Épilation laser, mais version douce.", "Pas d’ambiance clinique froide. La direction visuelle est chaude, féminine, glowy, et rassure avant même la réservation."],
        ["Résultats réels", "Un message clair, une réservation simple, et une présentation qui inspire confiance."],
        ["Meilleurs prix", "Les prix peuvent être confirmés directement sur WhatsApp selon la zone ou le pack."]
      ]
    },
    services: {
      kicker: "Services",
      title: "Choisis ta session glow",
      text: "Les cartes de services sont prêtes pour un vrai business. Tu peux garder ces textes ou ajouter les prix exacts plus tard.",
      mostRequested: "Le plus demandé",
      bookThis: "Réserver",
      askWhatsapp: "Demander sur WhatsApp",
      cards: [
        ["Épilation Laser", "Pour une peau douce, facile à entretenir, avec un fini clean et confiant."],
        ["Laser Corps Complet", "Une session glow-up complète pour une routine peau douce de A à Z."],
        ["Laser Visage", "Un soin doux et précis pour les zones délicates, avec une approche beauté-first."],
        ["Laser Aisselles", "Rapide, clean, parfait pour la fraîcheur et la confiance au quotidien."],
        ["Laser Bikini", "Privé, doux, avec une communication centrée sur le confort."],
        ["Tu ne sais pas quoi réserver ?", "Envoie un message WhatsApp et Gloww peut te guider vers la bonne session."]
      ],
      options: {
        "Laser Hair Removal": "Épilation Laser",
        "Full Body Laser": "Laser Corps Complet",
        "Face Laser": "Laser Visage",
        "Underarms Laser": "Laser Aisselles",
        "Bikini Laser": "Laser Bikini",
        "Consultation / Price Info": "Consultation / Infos prix"
      }
    },
    process: {
      kicker: "Le Flow Gloww",
      title: "De la découverte Instagram au rendez-vous confirmé.",
      text: "Le site transforme l’attention en réservations WhatsApp sans compliquer le parcours cliente.",
      steps: [
        ["Choisis ton service", "Zone laser, pack ou consultation."],
        ["Choisis date & heure", "Formulaire rapide, pas de compte compliqué."],
        ["Confirme sur WhatsApp", "Le message s’ouvre déjà prêt."],
        ["Viens & glow", "Nejma, Tanger — facile à trouver."]
      ]
    },
    booking: {
      kicker: "Réservation WhatsApp",
      title: "Réserve ton rendez-vous en un clic doux.",
      text: "Remplis le formulaire et WhatsApp s’ouvrira avec un message propre, prêt à envoyer à Gloww.",
      whatsapp: "WhatsApp",
      location: "Localisation",
      locationText: "Nejma, Tanger"
    },
    form: {
      name: "Ton nom",
      phone: "Téléphone",
      service: "Service",
      date: "Date souhaitée",
      time: "Heure souhaitée",
      notes: "Notes",
      namePlaceholder: "ex : Sara",
      phonePlaceholder: "ex : 06 00 00 00 00",
      notesPlaceholder: "Indique la zone, le pack ou ta question...",
      submit: "Confirmer sur WhatsApp",
      note: "Aucun paiement ici — le site prépare seulement ton message WhatsApp."
    },
    location: {
      kicker: "Trouver Gloww",
      title: "Nejma, Tanger — près de Supermarché Sabrine.",
      text: "Confirme d’abord sur WhatsApp, puis utilise le bouton localisation pour venir facilement.",
      button: "Ouvrir la localisation"
    },
    faq: {
      kicker: "Questions",
      title: "Des réponses douces avant de réserver.",
      items: [
        ["Comment réserver ?", "Choisis un service, une date et une heure. Ensuite, confirme le message généré sur WhatsApp."],
        ["Puis-je demander les prix d’abord ?", "Oui. Choisis “Consultation / Infos prix” et envoie ta question sur WhatsApp."],
        ["Où se trouve Gloww ?", "Gloww se trouve à Nejma, Tanger, près de Supermarché Sabrine."],
        ["Ce site est-il prêt pour portfolio ?", "Oui. Design, booking flow, contenu et responsive sont construits comme un vrai projet client."]
      ]
    },
    footerText: "Beauté laser avec une expérience douce et glowy.",
    whatsapp: {
      greeting: "Bonjour Gloww, je souhaite réserver un rendez-vous ✨",
      labels: ["Nom", "Téléphone", "Service", "Date souhaitée", "Heure souhaitée", "Notes", "Localisation"],
      noNotes: "Pas de notes supplémentaires",
      location: "Gloww Laser Studio, Nejma, Tanger"
    }
  },

  ar: {
    metaTitle: "Gloww Laser Studio — حجز الجمال والليزر في طنجة",
    metaDescription: "Gloww Laser Studio في طنجة. موقع ناعم وبريميوم مع حجز عبر واتساب لجلسات الليزر والجمال.",
    skip: "انتقلي إلى الحجز",
    nav: ["الرئيسية", "من نحن", "الخدمات", "الحجز"],
    bookNow: "احجزي الآن",
    hero: {
      title1: "اكتشفي",
      title2: "توهجك",
      title3: "بطبيعية",
      description: "عناية ليزر في طنجة لبشرة ناعمة، ثقة خفيفة، وإحساس clean glow.",
      proofStrong: "نتائج حقيقية",
      proofText: "بنات يحببن نعومة بشرتهن",
      cta: "احجزي جلسة Glow",
      note: "ليزر • بشرة ناعمة • ثقة يومية",
      chips: ["عناية ليزر", "روتين Glow", "حجز واتساب"],
      quoteLabel: "ملاحظة GLOWW",
      quoteTitle: "بشرة ناعمة. توهج نظيف. طاقة البطلة.",
      quoteText: "ناعمة، منعشة، وطبيعية — احجزي لحظة التوهج ديالك."
    },
    about: {
      kicker: "Gloww Laser Studio",
      title: "مصمم للبنات اللي باغين بشرة ناعمة بلا توتر.",
      text: "Gloww ستوديو ليزر في طنجة مركز على إزالة الشعر بالليزر، نتائج واضحة، وتجربة جمالية ناعمة من أول رسالة حتى آخر glow.",
      cards: [
        ["إزالة الشعر بالليزر، ولكن بإحساس ناعم.", "بلا إحساس العيادة الباردة. الاتجاه البصري دافئ، أنثوي، وglowy باش الزبونة تحس بالأمان قبل الحجز."],
        ["نتائج حقيقية", "رسالة واضحة، حجز بسيط، وتقديم يعطي ثقة."],
        ["أفضل الأسعار", "يمكن تأكيد الأسعار مباشرة عبر واتساب حسب المنطقة أو الباقة."]
      ]
    },
    services: {
      kicker: "الخدمات",
      title: "اختاري جلسة الـ glow ديالك",
      text: "بطاقات الخدمات جاهزة للاستعمال الحقيقي، ويمكن تحديثها لاحقاً بالأسعار الدقيقة.",
      mostRequested: "الأكثر طلباً",
      bookThis: "احجزي هذه",
      askWhatsapp: "اسألي على واتساب",
      cards: [
        ["إزالة الشعر بالليزر", "لبشرة ناعمة وسهلة العناية مع إحساس نظيف وواثق."],
        ["ليزر الجسم الكامل", "جلسة glow-up كاملة للزبونات اللي باغين روتين نعومة شامل."],
        ["ليزر الوجه", "عناية دقيقة وناعمة للمناطق الحساسة بتجربة جمالية مريحة."],
        ["ليزر الإبطين", "سريع ونظيف ومثالي للانتعاش والثقة اليومية."],
        ["ليزر البيكيني", "خصوصية، لطف، وتواصل مركز على الراحة."],
        ["ما عرفتِش شنو تحجزي؟", "رسلي رسالة على واتساب وGloww يوجهك للجلسة المناسبة."]
      ],
      options: {
        "Laser Hair Removal": "إزالة الشعر بالليزر",
        "Full Body Laser": "ليزر الجسم الكامل",
        "Face Laser": "ليزر الوجه",
        "Underarms Laser": "ليزر الإبطين",
        "Bikini Laser": "ليزر البيكيني",
        "Consultation / Price Info": "استشارة / معلومات الأسعار"
      }
    },
    process: {
      kicker: "مسار Gloww",
      title: "من اكتشاف إنستغرام إلى موعد مؤكد.",
      text: "الموقع مصمم ليحول الاهتمام إلى حجوزات واتساب بسهولة وبدون تعقيد.",
      steps: [
        ["اختاري الخدمة", "منطقة الليزر، الباقة، أو الاستشارة."],
        ["اختاري التاريخ والوقت", "فورم سريع بلا حساب معقد."],
        ["أكدي على واتساب", "الرسالة تفتح جاهزة للإرسال."],
        ["وصلي وتوهجي", "نجمة، طنجة — سهل الوصول."]
      ]
    },
    booking: {
      kicker: "حجز واتساب",
      title: "احجزي موعدك بنقرة ناعمة واحدة.",
      text: "عمري الفورم وسيفتح واتساب برسالة مرتبة وجاهزة للإرسال إلى Gloww.",
      whatsapp: "واتساب",
      location: "الموقع",
      locationText: "نجمة، طنجة"
    },
    form: {
      name: "الاسم",
      phone: "الهاتف",
      service: "الخدمة",
      date: "التاريخ المفضل",
      time: "الوقت المفضل",
      notes: "ملاحظات",
      namePlaceholder: "مثال: سارة",
      phonePlaceholder: "مثال: 06 00 00 00 00",
      notesPlaceholder: "اكتبي المنطقة، الباقة، أو أي سؤال...",
      submit: "تأكيد عبر واتساب",
      note: "لا يوجد دفع هنا — الموقع فقط يجهز رسالة واتساب."
    },
    location: {
      kicker: "أين يوجد Gloww",
      title: "نجمة، طنجة — قريب من Supermarché Sabrine.",
      text: "أكدي الحجز على واتساب، ثم استعملي زر الموقع للوصول بسهولة.",
      button: "فتح الموقع"
    },
    faq: {
      kicker: "أسئلة",
      title: "أجوبة ناعمة قبل الحجز.",
      items: [
        ["كيف أحجز؟", "اختاري خدمة، تاريخ، ووقت في الفورم، ثم أكدي الرسالة على واتساب."],
        ["هل يمكنني السؤال عن الأسعار أولاً؟", "نعم. اختاري “استشارة / معلومات الأسعار” وأرسلي سؤالك عبر واتساب."],
        ["أين يوجد Gloww؟", "Gloww يوجد في نجمة، طنجة، قرب Supermarché Sabrine."],
        ["هل هذا الموقع جاهز للبورتفوليو؟", "نعم. التصميم، مسار الحجز، المحتوى، والتجاوب كلها مبنية كمشروع عميل حقيقي."]
      ]
    },
    footerText: "عناية ليزر بتجربة ناعمة وglowy.",
    whatsapp: {
      greeting: "السلام عليكم Gloww، أريد حجز موعد ✨",
      labels: ["الاسم", "الهاتف", "الخدمة", "التاريخ المفضل", "الوقت المفضل", "ملاحظات", "الموقع"],
      noNotes: "لا توجد ملاحظات إضافية",
      location: "Gloww Laser Studio، نجمة، طنجة"
    }
  },

  es: {
    metaTitle: "Gloww Laser Studio — Reservas de belleza y láser en Tánger",
    metaDescription: "Gloww Laser Studio en Tánger. Una web de belleza premium con reserva por WhatsApp para depilación láser y tratamientos glow.",
    skip: "Ir a reserva",
    nav: ["Inicio", "Sobre Gloww", "Servicios", "Reserva"],
    bookNow: "RESERVAR",
    hero: {
      title1: "Revela tu",
      title2: "Glow",
      title3: "Natural",
      description: "Cuidado láser de belleza en Tánger para piel suave, confianza ligera y energía clean glow.",
      proofStrong: "Resultados reales",
      proofText: "chicas que aman su piel",
      cta: "Reserva tu Glow",
      note: "Láser • piel suave • confianza diaria",
      chips: ["Cuidado Láser", "Rutina Glow", "Reserva WhatsApp"],
      quoteLabel: "NOTA GLOWW",
      quoteTitle: "Piel suave. Glow limpio. Energía protagonista.",
      quoteText: "Suave, fresca y naturalmente cute — reserva tu momento glow."
    },
    about: {
      kicker: "Gloww Laser Studio",
      title: "Diseñado para chicas que quieren piel suave sin estrés.",
      text: "Gloww es un estudio láser en Tánger enfocado en depilación láser, resultados visibles y una experiencia de belleza suave desde el primer mensaje hasta el glow final.",
      cards: [
        ["Depilación láser, pero en modo suave.", "Nada de sensación clínica fría. La dirección visual es cálida, femenina, glowy y transmite seguridad antes de reservar."],
        ["Resultados reales", "Mensaje claro, reserva simple y presentación centrada en confianza."],
        ["Mejores precios", "Los precios se pueden confirmar directamente por WhatsApp según zona o paquete."]
      ]
    },
    services: {
      kicker: "Servicios",
      title: "Elige tu sesión glow",
      text: "Las tarjetas de servicios están listas para uso real. Puedes dejarlas generales o añadir precios exactos después.",
      mostRequested: "Más pedido",
      bookThis: "Reservar",
      askWhatsapp: "Preguntar por WhatsApp",
      cards: [
        ["Depilación Láser", "Para piel suave, fácil de mantener, con un acabado limpio y seguro."],
        ["Láser Cuerpo Completo", "Una sesión glow-up completa para una rutina de piel suave total."],
        ["Láser Facial", "Cuidado suave y preciso para zonas delicadas con experiencia beauty-first."],
        ["Láser Axilas", "Rápido, limpio y perfecto para frescura y confianza diaria."],
        ["Láser Bikini", "Privado, suave y comunicado con enfoque en comodidad."],
        ["¿No sabes qué reservar?", "Envía un WhatsApp y Gloww puede guiarte a la sesión adecuada."]
      ],
      options: {
        "Laser Hair Removal": "Depilación Láser",
        "Full Body Laser": "Láser Cuerpo Completo",
        "Face Laser": "Láser Facial",
        "Underarms Laser": "Láser Axilas",
        "Bikini Laser": "Láser Bikini",
        "Consultation / Price Info": "Consulta / Info precios"
      }
    },
    process: {
      kicker: "El Flow Gloww",
      title: "De descubrirlo en Instagram a cita confirmada.",
      text: "La web convierte atención en reservas por WhatsApp sin hacer que la clienta piense demasiado.",
      steps: [
        ["Elige tu servicio", "Zona láser, paquete o consulta."],
        ["Elige fecha y hora", "Formulario rápido, sin cuenta complicada."],
        ["Confirma por WhatsApp", "El mensaje se abre ya formateado."],
        ["Llega y glow", "Nejma, Tánger — fácil de encontrar."]
      ]
    },
    booking: {
      kicker: "Reserva WhatsApp",
      title: "Reserva tu cita en un clic suave.",
      text: "Rellena el formulario y se abrirá WhatsApp con un mensaje limpio listo para enviar a Gloww.",
      whatsapp: "WhatsApp",
      location: "Ubicación",
      locationText: "Nejma, Tánger"
    },
    form: {
      name: "Tu nombre",
      phone: "Teléfono",
      service: "Servicio",
      date: "Fecha preferida",
      time: "Hora preferida",
      notes: "Notas",
      namePlaceholder: "ej: Sara",
      phonePlaceholder: "ej: 06 00 00 00 00",
      notesPlaceholder: "Dinos la zona, el paquete o tu pregunta...",
      submit: "Confirmar por WhatsApp",
      note: "No hay pago aquí — solo prepara tu mensaje de WhatsApp."
    },
    location: {
      kicker: "Encuentra Gloww",
      title: "Nejma, Tánger — cerca de Supermarché Sabrine.",
      text: "Confirma por WhatsApp y luego usa el botón de ubicación para llegar fácil.",
      button: "Abrir ubicación"
    },
    faq: {
      kicker: "Preguntas",
      title: "Respuestas suaves antes de reservar.",
      items: [
        ["¿Cómo reservo?", "Elige servicio, fecha y hora en el formulario. Luego confirma el mensaje generado en WhatsApp."],
        ["¿Puedo preguntar precios primero?", "Sí. Elige “Consulta / Info precios” y envía tu pregunta por WhatsApp."],
        ["¿Dónde está Gloww?", "Gloww está en Nejma, Tánger, cerca de Supermarché Sabrine."],
        ["¿Esta web está lista para portfolio?", "Sí. Diseño, flujo de reserva, contenido y responsive están construidos como un proyecto real."]
      ]
    },
    footerText: "Belleza láser con una experiencia suave y glowy.",
    whatsapp: {
      greeting: "Hola Gloww, quiero reservar una cita ✨",
      labels: ["Nombre", "Teléfono", "Servicio", "Fecha preferida", "Hora preferida", "Notas", "Ubicación"],
      noNotes: "Sin notas extra",
      location: "Gloww Laser Studio, Nejma, Tánger"
    }
  }
};

let currentLang = "en";

function text(selector, value) {
  const el = document.querySelector(selector);
  if (el) el.textContent = value;
}

function textAll(selector, value) {
  document.querySelectorAll(selector).forEach((el) => {
    el.textContent = value;
  });
}

function setLabel(inputId, value) {
  const input = document.getElementById(inputId);
  const label = input?.closest("label");
  if (!label) return;

  const firstTextNode = [...label.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
  if (firstTextNode) {
    firstTextNode.textContent = `\n              ${value}\n              `;
  }
}

function applyLanguage(lang) {
  const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
  const t = translations[safeLang];
  currentLang = safeLang;

  document.documentElement.lang = safeLang;
  document.documentElement.dir = safeLang === "ar" ? "rtl" : "ltr";
  document.title = t.metaTitle;
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.setAttribute("content", t.metaDescription);

  text(".skip-link", t.skip);

  const nav = document.querySelectorAll(".nav-link");
  nav.forEach((link, index) => {
    if (t.nav[index]) link.textContent = t.nav[index];
  });
  text('.buy-button > span:first-child', t.bookNow);

  text(".copy-liquid h1 span:nth-child(1)", t.hero.title1);
  text(".glow-word", t.hero.title2);
  text(".copy-liquid h1 span:nth-child(3)", t.hero.title3);
  text(".hero-description", t.hero.description);
  text(".social-proof strong", t.hero.proofStrong);
  text(".social-proof p span", t.hero.proofText);
  text(".explore-button > span:first-child", t.hero.cta);
  text(".mini-note", t.hero.note);
  document.querySelectorAll(".feature-chip span").forEach((chip, index) => {
    if (t.hero.chips[index]) chip.textContent = t.hero.chips[index];
  });
  text(".quote-label", t.hero.quoteLabel);
  text(".quote-card h2", t.hero.quoteTitle);
  text(".quote-card p:last-child", t.hero.quoteText);

  text("#about .section-kicker", t.about.kicker);
  text("#about .split-heading h2", t.about.title);
  text("#about .split-heading p", t.about.text);
  document.querySelectorAll("#about .signature-card").forEach((card, index) => {
    const item = t.about.cards[index];
    if (!item) return;
    const h3 = card.querySelector("h3");
    const p = card.querySelector("p");
    if (h3) h3.textContent = item[0];
    if (p) p.textContent = item[1];
  });

  text("#services .section-kicker", t.services.kicker);
  text("#services .section-header h2", t.services.title);
  text("#services .section-header p", t.services.text);
  text(".featured-service .service-top strong", t.services.mostRequested);
  document.querySelectorAll("#services .service-card").forEach((card, index) => {
    const item = t.services.cards[index];
    if (!item) return;
    const h3 = card.querySelector("h3");
    const p = card.querySelector("p");
    const a = card.querySelector("a");
    if (h3) h3.textContent = item[0];
    if (p) p.textContent = item[1];
    if (a) a.textContent = card.classList.contains("soft-callout") ? t.services.askWhatsapp : t.services.bookThis;
  });

  Object.entries(t.services.options).forEach(([value, label]) => {
    const option = document.querySelector(`#service option[value="${CSS.escape(value)}"]`);
    if (option) option.textContent = label;
  });

  text("#process .section-kicker", t.process.kicker);
  text("#process .section-header h2", t.process.title);
  text("#process .section-header p", t.process.text);
  document.querySelectorAll("#process .step-card").forEach((card, index) => {
    const item = t.process.steps[index];
    if (!item) return;
    const h3 = card.querySelector("h3");
    const p = card.querySelector("p");
    if (h3) h3.textContent = item[0];
    if (p) p.textContent = item[1];
  });

  text("#booking .section-kicker", t.booking.kicker);
  text("#booking .booking-copy h2", t.booking.title);
  text("#booking .booking-copy > p", t.booking.text);
  text("#booking .contact-pill:nth-child(1) span", t.booking.whatsapp);
  text("#booking .contact-pill:nth-child(2) span", t.booking.location);
  text("#booking .contact-pill:nth-child(2) strong", t.booking.locationText);

  setLabel("clientName", t.form.name);
  setLabel("clientPhone", t.form.phone);
  setLabel("service", t.form.service);
  setLabel("date", t.form.date);
  setLabel("time", t.form.time);
  setLabel("notes", t.form.notes);
  document.getElementById("clientName")?.setAttribute("placeholder", t.form.namePlaceholder);
  document.getElementById("clientPhone")?.setAttribute("placeholder", t.form.phonePlaceholder);
  document.getElementById("notes")?.setAttribute("placeholder", t.form.notesPlaceholder);
  text(".whatsapp-submit span", t.form.submit);
  text(".form-note", t.form.note);

  text("#location .section-kicker", t.location.kicker);
  text("#location h2", t.location.title);
  text("#location p", t.location.text);
  text(".map-button", t.location.button);

  text("#support .section-kicker", t.faq.kicker);
  text("#support .section-header h2", t.faq.title);
  document.querySelectorAll(".faq-grid details").forEach((detail, index) => {
    const item = t.faq.items[index];
    if (!item) return;
    const summary = detail.querySelector("summary");
    const p = detail.querySelector("p");
    if (summary) summary.textContent = item[0];
    if (p) p.textContent = item[1];
  });

  text(".footer p", t.footerText);
  text('.footer nav a[href="#about"]', t.nav[1]);
  text('.footer nav a[href="#services"]', t.nav[2]);
  text('.footer nav a[href="#booking"]', t.nav[3]);

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === safeLang);
    button.setAttribute("aria-pressed", String(button.dataset.lang === safeLang));
  });

  localStorage.setItem("gloww-language", safeLang);
}

function detectBrowserLanguage() {
  const stored = localStorage.getItem("gloww-language");
  if (SUPPORTED_LANGS.includes(stored)) return stored;

  const browserLangs = navigator.languages?.length ? navigator.languages : [navigator.language || "en"];
  for (const item of browserLangs) {
    const lang = item.toLowerCase().split("-")[0];
    if (SUPPORTED_LANGS.includes(lang)) return lang;
  }

  return "en";
}


/* =========================================================
   V5 ADD-ONS: packages, Instagram gallery, final CTA translations
   ========================================================= */
const v5Translations = {
  en: {
    nav: ["Home", "About", "Services", "Packages", "Booking"],
    packages: {
      kicker: "Glow Packages",
      title: "Soft plans for every smooth-skin era.",
      text: "Packages are designed as conversion cards: clear, cute, and ready to send the client directly to WhatsApp.",
      labels: ["Starter", "Most Gloww", "Full Era"],
      cards: [
        ["First Glow", "Perfect for one area, first-time clients, or a quick price check.", ["One selected laser area", "WhatsApp guidance", "Comfort-first appointment"], "Ask for price"],
        ["Smooth Routine", "The cute middle option for clients who want consistent smooth-skin results.", ["Multiple laser areas", "Routine planning", "Follow-up on WhatsApp"], "Book package"],
        ["Full Glow Plan", "For full body or custom areas when the client wants the complete Gloww experience.", ["Full-body consultation", "Custom package advice", "Premium booking flow"], "Plan on WhatsApp"]
      ],
      options: { "Starter Glow Package": "Starter Glow Package", "Smooth Routine Package": "Smooth Routine Package", "Full Glow Plan": "Full Glow Plan" }
    },
    gallery: {
      kicker: "Instagram Glow",
      title: "Built to feel like a beauty feed, not a boring clinic page.",
      text: "Soft cards, glossy captions, and Instagram-style moments make the brand feel alive before the client books.",
      button: "Open Instagram",
      tags: ["Gloww", "Laser", "Routine", "Tangier"],
      cards: [["Smooth skin mood", "soft confidence after every session"], ["Clean care", "comfort-first beauty ritual"], ["Glow plan", "choose, confirm, arrive"], ["Nejma beauty stop", "local, soft, and easy to book"]]
    },
    finalCta: { kicker: "Start Your Glow", title: "Your smooth skin era starts now.", text: "One form, one WhatsApp message, and your appointment request is ready.", primary: "Book on WhatsApp", secondary: "See the vibe" },
    footer: { packages: "Packages", gallery: "Gallery" }
  },
  fr: {
    nav: ["Accueil", "À propos", "Services", "Packs", "Réservation"],
    packages: {
      kicker: "Packs Glow",
      title: "Des formules douces pour chaque smooth-skin era.",
      text: "Des cartes pensées pour convertir : claires, cute, et prêtes à envoyer la cliente directement sur WhatsApp.",
      labels: ["Starter", "Plus Gloww", "Full Era"],
      cards: [
        ["First Glow", "Parfait pour une zone, une première cliente, ou une demande de prix rapide.", ["Une zone laser au choix", "Conseil sur WhatsApp", "Rendez-vous comfort-first"], "Demander le prix"],
        ["Smooth Routine", "L’option cute pour les clientes qui veulent des résultats réguliers et une peau douce.", ["Plusieurs zones laser", "Plan de routine", "Suivi sur WhatsApp"], "Réserver le pack"],
        ["Full Glow Plan", "Pour corps complet ou zones personnalisées quand la cliente veut l’expérience Gloww complète.", ["Consultation corps complet", "Conseil pack personnalisé", "Parcours premium"], "Planifier sur WhatsApp"]
      ],
      options: { "Starter Glow Package": "Pack First Glow", "Smooth Routine Package": "Pack Smooth Routine", "Full Glow Plan": "Full Glow Plan" }
    },
    gallery: {
      kicker: "Glow Instagram",
      title: "Pensé comme un feed beauté, pas comme une page clinique ennuyeuse.",
      text: "Cartes soft, captions glossy et moments façon Instagram rendent la marque vivante avant la réservation.",
      button: "Ouvrir Instagram",
      tags: ["Gloww", "Laser", "Routine", "Tanger"],
      cards: [["Mood peau douce", "confiance douce après chaque session"], ["Soin clean", "rituel beauté comfort-first"], ["Plan glow", "choisir, confirmer, arriver"], ["Beauty stop à Nejma", "local, doux, facile à réserver"]]
    },
    finalCta: { kicker: "Commence ton Glow", title: "Ton ère peau douce commence maintenant.", text: "Un formulaire, un message WhatsApp, et ta demande de rendez-vous est prête.", primary: "Réserver sur WhatsApp", secondary: "Voir le vibe" },
    footer: { packages: "Packs", gallery: "Galerie" }
  },
  ar: {
    nav: ["الرئيسية", "من نحن", "الخدمات", "الباقات", "الحجز"],
    packages: {
      kicker: "باقات جلو",
      title: "باقات ناعمة لكل مرحلة بشرة ملساء.",
      text: "صممنا الباقات باش تكون واضحة، كيوت، وتوجه العميلة مباشرة للحجز عبر واتساب.",
      labels: ["البداية", "الأكثر جلو", "الباقة الكاملة"],
      cards: [
        ["أول جلو", "مناسبة لمنطقة واحدة، أول تجربة، أو سؤال سريع عن الثمن.", ["منطقة ليزر واحدة", "توجيه عبر واتساب", "موعد مريح ولطيف"], "اسألي عن الثمن"],
        ["روتين النعومة", "الخيار الكيوت للعميلات اللي باغيين نتائج مستمرة وبشرة ناعمة.", ["عدة مناطق ليزر", "تخطيط الروتين", "متابعة على واتساب"], "احجزي الباقة"],
        ["خطة جلو كاملة", "للجسم كامل أو مناطق مخصصة عندما تريد العميلة تجربة Gloww كاملة.", ["استشارة للجسم كامل", "اقتراح باقة مخصصة", "تجربة حجز بريميوم"], "خططي عبر واتساب"]
      ],
      options: { "Starter Glow Package": "باقة أول جلو", "Smooth Routine Package": "باقة روتين النعومة", "Full Glow Plan": "خطة جلو كاملة" }
    },
    gallery: {
      kicker: "جلو إنستغرام",
      title: "مصمم ليحس كأنه فيد بيوتي، وليس صفحة عيادة مملة.",
      text: "كروت ناعمة، كابشنات لامعة، ولمسات إنستغرامية تجعل البراند حي قبل الحجز.",
      button: "افتحي إنستغرام",
      tags: ["Gloww", "ليزر", "روتين", "طنجة"],
      cards: [["مزاج البشرة الناعمة", "ثقة ناعمة بعد كل جلسة"], ["عناية نظيفة", "روتين جمال مريح"], ["خطة جلو", "اختاري، أكدي، وصلي"], ["محطة الجمال في النجمة", "قريبة، ناعمة، وسهلة الحجز"]]
    },
    finalCta: { kicker: "ابدئي جلو ديالك", title: "مرحلة البشرة الناعمة تبدأ الآن.", text: "فورم واحد، رسالة واتساب واحدة، وطلب الموعد يصبح جاهزاً.", primary: "احجزي عبر واتساب", secondary: "شاهدي الستايل" },
    footer: { packages: "الباقات", gallery: "المعرض" }
  },
  es: {
    nav: ["Inicio", "Sobre", "Servicios", "Packs", "Reserva"],
    packages: {
      kicker: "Packs Glow",
      title: "Planes suaves para cada era de piel lisa.",
      text: "Packs diseñados para convertir: claros, cute y listos para llevar a la clienta directo a WhatsApp.",
      labels: ["Starter", "Más Gloww", "Full Era"],
      cards: [
        ["First Glow", "Perfecto para una zona, primeras clientas o una consulta rápida de precio.", ["Una zona láser", "Guía por WhatsApp", "Cita comfort-first"], "Pedir precio"],
        ["Smooth Routine", "La opción cute para clientas que quieren resultados constantes y piel suave.", ["Varias zonas láser", "Plan de rutina", "Seguimiento por WhatsApp"], "Reservar pack"],
        ["Full Glow Plan", "Para cuerpo completo o zonas personalizadas cuando la clienta quiere la experiencia Gloww completa.", ["Consulta cuerpo completo", "Consejo de pack personalizado", "Flujo premium de reserva"], "Planear por WhatsApp"]
      ],
      options: { "Starter Glow Package": "Pack First Glow", "Smooth Routine Package": "Pack Smooth Routine", "Full Glow Plan": "Full Glow Plan" }
    },
    gallery: {
      kicker: "Glow Instagram",
      title: "Creado para sentirse como un feed beauty, no una página clínica aburrida.",
      text: "Cards suaves, captions glossy y momentos estilo Instagram hacen que la marca se sienta viva antes de reservar.",
      button: "Abrir Instagram",
      tags: ["Gloww", "Láser", "Rutina", "Tánger"],
      cards: [["Mood piel suave", "confianza suave después de cada sesión"], ["Cuidado clean", "ritual beauty comfort-first"], ["Plan glow", "elegir, confirmar, llegar"], ["Beauty stop en Nejma", "local, suave y fácil de reservar"]]
    },
    finalCta: { kicker: "Empieza tu Glow", title: "Tu era de piel suave empieza ahora.", text: "Un formulario, un mensaje de WhatsApp y tu solicitud de cita está lista.", primary: "Reservar por WhatsApp", secondary: "Ver el vibe" },
    footer: { packages: "Packs", gallery: "Galería" }
  }
};

function applyV5Language(lang) {
  const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
  const t = v5Translations[safeLang] || v5Translations.en;

  document.querySelectorAll(".nav-link").forEach((link, index) => { if (t.nav[index]) link.textContent = t.nav[index]; });

  text("#packages .section-kicker", t.packages.kicker);
  text("#packages .section-header h2", t.packages.title);
  text("#packages .section-header p", t.packages.text);
  document.querySelectorAll("#packages .package-card").forEach((card, index) => {
    const item = t.packages.cards[index];
    if (!item) return;
    text("#packages .package-card:nth-child(" + (index + 1) + ") .package-label", t.packages.labels[index]);
    const h3 = card.querySelector("h3");
    const p = card.querySelector(".package-copy");
    const a = card.querySelector("a");
    const list = card.querySelectorAll("li");
    if (h3) h3.textContent = item[0];
    if (p) p.textContent = item[1];
    item[2].forEach((liText, liIndex) => { if (list[liIndex]) list[liIndex].textContent = liText; });
    if (a) a.textContent = item[3];
  });
  Object.entries(t.packages.options).forEach(([value, label]) => {
    const option = document.querySelector('#service option[value="' + CSS.escape(value) + '"]');
    if (option) option.textContent = label;
  });

  text("#gallery .section-kicker", t.gallery.kicker);
  text("#gallery .gallery-copy h2", t.gallery.title);
  text("#gallery .gallery-copy p", t.gallery.text);
  text("#gallery .instagram-link", t.gallery.button);
  document.querySelectorAll("#gallery .insta-card").forEach((card, index) => {
    const item = t.gallery.cards[index];
    if (!item) return;
    const tag = card.querySelector(".insta-tag");
    const h3 = card.querySelector("h3");
    const p = card.querySelector("p");
    if (tag) tag.textContent = t.gallery.tags[index];
    if (h3) h3.textContent = item[0];
    if (p) p.textContent = item[1];
  });

  text("#start-glow .section-kicker", t.finalCta.kicker);
  text("#start-glow h2", t.finalCta.title);
  text("#start-glow p", t.finalCta.text);
  text("#start-glow .explore-button > span:first-child", t.finalCta.primary);
  text("#start-glow .ghost-cta", t.finalCta.secondary);

  text('.footer nav a[href="#packages"]', t.footer.packages);
  text('.footer nav a[href="#gallery"]', t.footer.gallery);
  text('.footer nav a[href="#booking"]', t.nav[4]);
}

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
    applyV5Language(button.dataset.lang);
  });
});

const initialLanguage = detectBrowserLanguage();
applyLanguage(initialLanguage);
applyV5Language(initialLanguage);

const serviceLinks = document.querySelectorAll("[data-service], [data-service-value]");
const serviceSelect = document.getElementById("service");

serviceLinks.forEach((link) => {
  link.addEventListener("click", () => {
    const value = link.dataset.serviceValue || link.dataset.service;
    if (serviceSelect && value) serviceSelect.value = value;
  });
});

const dateInput = document.getElementById("date");
if (dateInput) {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  dateInput.min = `${yyyy}-${mm}-${dd}`;
}

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const t = translations[currentLang] || translations.en;

    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const serviceSelect = document.getElementById("service");
    const service = serviceSelect.options[serviceSelect.selectedIndex]?.textContent || serviceSelect.value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const notes = document.getElementById("notes").value.trim() || t.whatsapp.noNotes;
    const [nameLabel, phoneLabel, serviceLabel, dateLabel, timeLabel, notesLabel, locationLabel] = t.whatsapp.labels;

    const message = [
      t.whatsapp.greeting,
      "",
      `${nameLabel}: ${name}`,
      `${phoneLabel}: ${phone}`,
      `${serviceLabel}: ${service}`,
      `${dateLabel}: ${date}`,
      `${timeLabel}: ${time}`,
      `${notesLabel}: ${notes}`,
      `${locationLabel}: ${t.whatsapp.location}`
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}


/* =========================================================
   V5 SCROLL REVEAL
   ========================================================= */
const revealTargets = document.querySelectorAll(".reveal, .reveal-card");
revealTargets.forEach((el, index) => {
  el.style.setProperty("--delay", Math.min(index * 45, 240) + "ms");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -70px 0px" });
  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("in-view"));
}

/* =========================================================
   V6: translate premium package badge
   ========================================================= */
const v6Translations = {
  en: { popularBadge: "Most Popular" },
  fr: { popularBadge: "Le plus choisi" },
  ar: { popularBadge: "الأكثر طلباً" },
  es: { popularBadge: "Más popular" }
};

function applyV6Language(lang) {
  const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
  const badge = document.querySelector(".popular-badge");
  if (badge) badge.textContent = v6Translations[safeLang].popularBadge;
}

const originalApplyV5Language = applyV5Language;
applyV5Language = function patchedApplyV5Language(lang) {
  originalApplyV5Language(lang);
  applyV6Language(lang);
};

applyV6Language(currentLang || detectBrowserLanguage());


/* =========================================================
   V9 TRANSLATIONS — new fuller-section elements
   ========================================================= */
const v9Translations = {
  en: {
    stats: [["500+", "smooth-skin requests"], ["4", "languages ready"], ["1-click", "WhatsApp booking"], ["Nejma", "Tangier location"]],
    serviceTags: [["Popular", "Clean finish", "Low-maintenance"], ["Full ritual", "Best for routine"], ["Precise", "Delicate areas"], ["Quick", "Everyday fresh"], ["Private", "Comfort-first"], ["Ask prices", "Get guided"]],
    serviceProof: ["Comfort-first care", "Price info by WhatsApp", "Soft, private booking"],
    packageSnapshots: [["Best for", "First visit"], ["Best for", "Consistent glow"], ["Best for", "Full body"]],
    stories: ["before care", "after glow", "client mood"],
    bookingNextTitle: "What happens next?",
    bookingNext: ["Send request", "Confirm on WhatsApp", "Arrive & glow"],
    locationDetails: ["Easy map link", "Central area", "Confirm first"],
    faqSupport: ["Still unsure?", "Use the consultation option and ask Gloww directly before booking.", "Ask first"],
    ctaPills: ["Laser care", "Soft skin", "Easy booking"]
  },
  fr: {
    stats: [["500+", "demandes peau douce"], ["4", "langues prêtes"], ["1 clic", "réservation WhatsApp"], ["Nejma", "adresse à Tanger"]],
    serviceTags: [["Populaire", "Fini clean", "Facile à garder"], ["Rituel complet", "Idéal routine"], ["Précis", "Zones délicates"], ["Rapide", "Fraîcheur quotidienne"], ["Privé", "Comfort-first"], ["Demander prix", "Être guidée"]],
    serviceProof: ["Soin comfort-first", "Prix via WhatsApp", "Réservation douce et privée"],
    packageSnapshots: [["Idéal pour", "Première visite"], ["Idéal pour", "Glow régulier"], ["Idéal pour", "Corps complet"]],
    stories: ["avant soin", "after glow", "mood cliente"],
    bookingNextTitle: "Et après ?",
    bookingNext: ["Envoyer la demande", "Confirmer sur WhatsApp", "Arriver & glow"],
    locationDetails: ["Lien map facile", "Zone centrale", "Confirmer d’abord"],
    faqSupport: ["Encore hésitante ?", "Choisis l’option consultation et demande à Gloww avant de réserver.", "Demander d’abord"],
    ctaPills: ["Soin laser", "Peau douce", "Réservation facile"]
  },
  ar: {
    stats: [["500+", "طلبات بشرة ناعمة"], ["4", "لغات جاهزة"], ["نقرة", "حجز واتساب"], ["نجمة", "الموقع في طنجة"]],
    serviceTags: [["مطلوب", "نتيجة نظيفة", "عناية سهلة"], ["روتين كامل", "مناسب للروتين"], ["دقيق", "مناطق حساسة"], ["سريع", "انتعاش يومي"], ["خصوصية", "راحة أولاً"], ["اسألي عن الثمن", "توجيه مباشر"]],
    serviceProof: ["راحة أولاً", "معلومات الأسعار عبر واتساب", "حجز ناعم وخاص"],
    packageSnapshots: [["مناسب لـ", "أول زيارة"], ["مناسب لـ", "توهج مستمر"], ["مناسب لـ", "الجسم كامل"]],
    stories: ["قبل العناية", "بعد الجلو", "مزاج العميلة"],
    bookingNextTitle: "ماذا بعد؟",
    bookingNext: ["إرسال الطلب", "التأكيد على واتساب", "الوصول والتوهج"],
    locationDetails: ["رابط خريطة سهل", "منطقة مركزية", "تأكيد أولاً"],
    faqSupport: ["ما زلتِ غير متأكدة؟", "اختاري الاستشارة واسألي Gloww مباشرة قبل الحجز.", "اسألي أولاً"],
    ctaPills: ["عناية ليزر", "بشرة ناعمة", "حجز سهل"]
  },
  es: {
    stats: [["500+", "solicitudes piel suave"], ["4", "idiomas listos"], ["1 clic", "reserva WhatsApp"], ["Nejma", "ubicación Tánger"]],
    serviceTags: [["Popular", "Acabado clean", "Bajo mantenimiento"], ["Ritual completo", "Ideal rutina"], ["Preciso", "Zonas delicadas"], ["Rápido", "Frescura diaria"], ["Privado", "Comfort-first"], ["Pedir precios", "Recibir guía"]],
    serviceProof: ["Cuidado comfort-first", "Precios por WhatsApp", "Reserva suave y privada"],
    packageSnapshots: [["Ideal para", "Primera visita"], ["Ideal para", "Glow constante"], ["Ideal para", "Cuerpo completo"]],
    stories: ["antes del cuidado", "after glow", "mood clienta"],
    bookingNextTitle: "¿Qué pasa después?",
    bookingNext: ["Enviar solicitud", "Confirmar por WhatsApp", "Llegar y glow"],
    locationDetails: ["Link de mapa fácil", "Zona central", "Confirmar primero"],
    faqSupport: ["¿Aún con dudas?", "Usa la opción consulta y pregunta a Gloww antes de reservar.", "Preguntar primero"],
    ctaPills: ["Cuidado láser", "Piel suave", "Reserva fácil"]
  }
};

function setMany(selector, values) {
  document.querySelectorAll(selector).forEach((el, index) => {
    if (values[index] !== undefined) el.textContent = values[index];
  });
}

function applyV9Language(lang) {
  const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : "en";
  const t = v9Translations[safeLang] || v9Translations.en;

  document.querySelectorAll(".glow-stats article").forEach((card, index) => {
    const item = t.stats[index];
    if (!item) return;
    const strong = card.querySelector("strong");
    const span = card.querySelector("span");
    if (strong) strong.textContent = item[0];
    if (span) span.textContent = item[1];
  });

  document.querySelectorAll(".service-tags").forEach((group, groupIndex) => {
    group.querySelectorAll("span").forEach((tag, tagIndex) => {
      const value = t.serviceTags[groupIndex]?.[tagIndex];
      if (value) tag.textContent = value;
    });
  });

  setMany(".service-proof-strip span", t.serviceProof);

  document.querySelectorAll(".package-snapshot").forEach((card, index) => {
    const item = t.packageSnapshots[index];
    if (!item) return;
    const span = card.querySelector("span");
    const strong = card.querySelector("strong");
    if (span) span.textContent = item[0];
    if (strong) strong.textContent = item[1];
  });

  setMany(".story-stack span", t.stories);
  text(".booking-next p", t.bookingNextTitle);
  document.querySelectorAll(".booking-next li").forEach((item, index) => {
    const number = String(index + 1).padStart(2, "0");
    if (t.bookingNext[index]) item.innerHTML = `<span>${number}</span>${t.bookingNext[index]}`;
  });

  setMany(".location-details span", t.locationDetails);

  const faqSupport = document.querySelector(".faq-support-strip");
  if (faqSupport) {
    const strong = faqSupport.querySelector("strong");
    const span = faqSupport.querySelector("span");
    const link = faqSupport.querySelector("a");
    if (strong) strong.textContent = t.faqSupport[0];
    if (span) span.textContent = t.faqSupport[1];
    if (link) link.textContent = t.faqSupport[2];
  }

  setMany(".cta-pills span", t.ctaPills);
}

const originalApplyV5LanguageForV9 = applyV5Language;
applyV5Language = function patchedApplyV5LanguageForV9(lang) {
  originalApplyV5LanguageForV9(lang);
  applyV9Language(lang);
};

applyV9Language(currentLang || detectBrowserLanguage());

/* =========================================================
   V10 FLOATING NAVBAR BEHAVIOR
   Adds a stronger glass state after the page starts scrolling.
   ========================================================= */
const floatingNavbar = document.querySelector(".navbar");

function updateFloatingNavbar() {
  if (!floatingNavbar) return;
  floatingNavbar.classList.toggle("is-scrolled", window.scrollY > 28);
}

window.addEventListener("scroll", updateFloatingNavbar, { passive: true });
window.addEventListener("resize", updateFloatingNavbar);
updateFloatingNavbar();
