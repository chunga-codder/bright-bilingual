// @/context/dictionaries.ts

export const dictionaries = {
  fr: {
    // Traductions communes ou globales
    common: {
      explore: "Explorer",
      contact: "Contactez-nous",
      loading: "Chargement...",
    },
    // Composant Navbar
    navbar: {
      about: 'À Propos',
      services: 'Services',
      admissions: 'Frais d\'Admission',
      blog: 'Blog',
      gallery: 'Galerie',
      contact: 'Contactez-nous',
      menu: 'Menu',
      close: 'Fermer',
      touch: 'Entrer en contact →',
      location: 'Localisation',
      hello: 'Dis Bonjour'
    },
    // Page Accueil / Hero Slider & Caractéristiques
    home: {
      title: "Bienvenue à Be Bright",
      subtitle: "L'excellence de l'éducation bilingue",
      view: "Vue du Campus",
      
      // Éléments du composant AestheticSlider
      heroSlider: {
        buttons: {
          explore: "Explorer les Programmes",
          virtualTour: "Visite Virtuelle"
        },
        slides: [
          {
            titlePrefix: "Trouvez ",
            titleSuffix: "l'école de vos rêves",
            description: "Créez votre propre parcours d'excellence artistique. Notre institution vous guide pour concrétiser votre vision et développer votre esthétique unique."
          },
          {
            titlePrefix: "Cultivez votre ",
            titleSuffix: "potentiel créatif",
            description: "Explorez diverses disciplines artistiques sous la tutelle de mentors expérimentés. Apprenez à transformer l'inspiration en réalisations tangibles."
          },
          {
            titlePrefix: "Rejoignez ",
            titleSuffix: "notre communauté",
            description: "Connectez-vous avec d'autres esprits créatifs, collaborez sur des projets innovants et participez à un écosystème dynamique qui soutient votre croissance."
          },
          {
            titlePrefix: "Détendez-vous ",
            titleSuffix: "dans notre environnement",
            description: "Profitez d'un espace de détente et de bien-être conçu pour favoriser la relaxation et l'inspiration."
          },
          {
            titlePrefix: "Vivez ",
            titleSuffix: "dans notre environnement",
            description: "Découvrez un espace conçu pour inspirer et favoriser votre croissance artistique."
          },
          {
            titlePrefix: "Profitez ",
            titleSuffix: "de nos installations",
            description: "Découvrez un espace conçu pour vous offrir une expérience de qualité et un confort optimal."
          },
          {
            titlePrefix: "Découvrez ",
            titleSuffix: "notre espace de vie",
            description: "Profitez d'un environnement conçu pour vous offrir un confort optimal et une expérience de qualité."
          }
        ]
      },

      // Éléments du composant Features
      featuresSection: {
        titlePrefix: "Une éducation pensée pour ",
        titleHighlight: "l'avenir",
        subtitle: "À Be Bright, nous ne nous contentons pas d'enseigner. Nous inspirons chaque élève à découvrir son potentiel unique à travers quatre piliers fondamentaux.",
        cards: {
          academic: {
            title: "Excellence Académique",
            desc: "Un programme rigoureux conçu pour stimuler la pensée critique et la réussite aux examens nationaux et internationaux."
          },
          bilingual: {
            title: "Immersion Bilingue",
            desc: "Un environnement où le français et l'anglais se côtoient naturellement pour une maîtrise parfaite des deux langues."
          },
          artistic: {
            title: "Éveil Artistique",
            desc: "Nous croyons que l'art est essentiel au développement. Nos ateliers encouragent l'expression et la créativité pure."
          },
          tech: {
            title: "Innovation & Tech",
            desc: "Intégration des outils numériques dès le plus jeune âge pour préparer nos élèves aux défis technologiques futurs."
          }
        }
      }
    },
    // Page About (Regroupe tous les composants de la page)
    about: {
      title: "À Propos de Nous",
      description: "Be Bright Bilingual Academy forme les leaders de demain...",
      
      // Éléments du composant AboutHero
      hero: {
        titlePrefix: "L'excellence au service de la ",
        titleHighlight: "créativité",
        paragraph1: "Fondée avec la vision de transformer le paysage éducatif, Be Bright Bilingual Academy is more than just a school. It is an incubator of talents where every child is encouraged to shine by their own light.",
        paragraph2: "Notre approche bilingue unique combine la rigueur académique internationale avec une sensibilisation artistique profonde.",
        imageAlt: "Bâtiments de Be Bright Academy"
      },
      
      // Éléments du composant AboutMission
      missionSection: {
        titlePrefix: "Les piliers de notre",
        titleHighlight: "engagement éducatif",
        subtitle: "Une fondation solide pour guider chaque élève vers son plein potentiel.",
        cards: {
          mission: {
            title: "Notre Mission",
            desc: "Offrir un environnement bilingue stimulant qui favorise l'innovation et le leadership."
          },
          vision: {
            title: "Notre Vision",
            desc: "Être la référence d'excellence académique en Afrique centrale."
          },
          values: {
            title: "Nos Valeurs",
            desc: "Discipline, Créativité, Respect mutuel et Excellence au quotidien."
          }
        }
      },

      // Éléments du composant AboutStats
      statsSection: {
        titlePrefix: "Découvrez nos ",
        titleHighlight: "résultats",
        titleSuffix: " en quelques chiffres clés.",
        cards: {
          experience: "Ans d'Expérience",
          success: "Taux de Réussite",
          teachers: "Enseignants Qualifiés",
          students: "Élèves Épanouis",
        }
      }
    },
    // Composant MapComponent (Gestion d'itinéraire, cartographie et fil d'ariane)
    mapComponent: {
      title: "Navigation du Campus",
      subtitle: "Trouvez votre itinéraire et explorez les locaux de Be Bright",
      timeline: "Chronologie",
      interactiveView: "Vue Interactive",
      campusName: "Be Bright Campus",
      searchPlaceholder: "Rechercher une salle, un bâtiment...",
      labels: {
        notifications: "Notifications",
        search: "Recherche",
        profile: "Profil",
        itinerary: "Itinéraire",
        layers: "Calques",
        saved: "Enregistré",
        share: "Partager"
      },
      directions: [
        "Entrée principale du campus Be Bright",
        "Suivre l'allée centrale vers le bâtiment administratif",
        "Tourner à gauche avant les ateliers artistiques",
        "Le laboratoire de technologie se trouve au premier étage"
      ]
    },
    // Composant Footer
    footer: {
      description: "L'excellence éducative au cœur de la créativité. Nous formons les leaders de demain dans un environnement bilingue et innovant.",
      titles: {
        navigation: "Navigation",
        programs: "Programmes",
        contact: "Contact"
      },
      links: {
        about: "À propos de nous",
        team: "Notre Équipe",
        admissions: "Admissions & Frais",
        yearbook: "Yearbook",
        resources: "Ressources utiles",
        primary: "Cycle Primaire",
        arts: "Arts & Design",
        bilingual: "Immersion Bilingue",
        legal: "Mentions Légales",
        privacy: "Confidentialité"
      },
      address: "Douala, Cameroun <br /> Quartier Bonaberi"
    },
    // À insérer dans l'objet "fr:"
    admissionCTA: {
    title: "Prêt à faire briller votre enfant ?",
    description: "Téléchargez notre brochure complète ou contactez-nous pour une visite guidée du campus.",
    buttons: {
        download: "Télécharger le dossier",
        contact: "Nous contacter"
    }
    },
    admissionHero: {
    titlePrefix: "Rejoignez notre",
    titleHighlight: "communauté",
    titleSuffix: "éducative.",
    description: "Nous accueillons des élèves curieux et créatifs tout au long de l'année. Découvrez nos modalités d'inscription et investissez dans l'avenir bilingue de votre enfant.",
    imageAlt: "Processus d'admission à Be Bright"
    },

    admissionProcess: {
  sectionTitle: "Processus d'admission",
  steps: [
    { title: "Dossier d'inscription", desc: "Remplissez le formulaire d'inscription en ligne ou sur place au sein du campus." },
    { title: "Entretien d'évaluation", desc: "Rencontre personnalisée avec la direction et analyse du potentiel créatif de l'enfant." },
    { title: "Validation finale", desc: "Confirmation officielle de l'admission et finalisation des frais initiaux." }
  ]
},
tuitionFees: {
  title: "Grille des frais scolaires 2026-2027",
  headers: {
    level: "Niveau Scolaire",
    registration: "Inscription",
    tuition: "Scolarité Annuelle"
  },
  levels: [
    { name: "Maternelle / Nursery", registration: "50 000 FCFA", tuition: "350 000 FCFA" },
    { name: "Primaire / Primary", registration: "50 000 FCFA", tuition: "450 000 FCFA" }
  ]
},

bentoBlog: {
  journal: "Journal",
  viewAll: "Voir toute l'actualité",
  readMore: "Lire plus",
  exploreTopics: "Explorer les thématiques",
  articleBilingual: {
    tag: "Pédagogie . Immersion",
    date: "15 Mai",
    title: "Pourquoi choisir le bilinguisme précoce ?"
  },
  articleArt: {
    tag: "Académie . Éveil",
    title: "L'art comme vecteur d'apprentissage",
    desc: "Découvrez comment nos ateliers de peinture et de musique stimulent la confiance en soi et l'autonomie de nos élèves..."
  },
  quickLinks: [
    "Menu équilibré de la cantine",
    "Calendrier des sorties scolaires"
  ],
  articleVideo: {
    tag: "Immersion . 4 Min",
    title: "Une journée type à l'académie"
  },
  articleSuccess: {
    tag: "Succès . 2026",
    badge: "TOP . RÉSULTATS",
    title: "100% de Réussite aux Examens"
  },
  categories: ["Pédagogie", "Sports", "Sciences", "Arts Plastiques", "Bilinguisme", "Événements", "Conseils Parents"]
},
blogHero: {
  titlePrefix: "L'actualité de",
  titleHighlight: "Be Bright",
  description: "Suivez les événements, les projets pédagogiques et les moments forts qui rythment la vie de nos élèves."
},

featuredPost: {
  badge: "À la une",
  title: "Retour sur la semaine de l'innovation bilingue 2026",
  description: "Nos élèves ont exploré de nouvelles manières d'apprendre en combinant technologie et créativité artistique au cœur de nos laboratoires.",
  readArticle: "Lire l'article"
},

bentoGallery: {
      imageAlt: "Infrastructure Be Bright",
      items: [
        { text: "" }, // Index 0: Image (mediatech.jpeg)
        { text: "Médiathèque & Innovation" }, // Index 1: Pattern
        { text: "" }, // Index 2: Image (student.jpeg)
        { text: "" }, // Index 3: Image (relaxation.jpeg)
        { text: "Espaces Créatifs" }, // Index 4: Pattern
        { text: "" }, // Index 5: Image (room.jpeg)
        { text: "Moments de Vie" }, // Index 6: Pattern
        { text: "" }, // Index 7: Image (suitespace.jpeg)
        { text: "" }, // Index 8: Image (toilet.jpeg)
        { text: "Infrastructures Modernes" } // Index 9: Pattern
      ]
    },

    campusVideoCTA: {
      titlePrefix: "Prêt à visiter notre",
      titleHighlight: "campus",
      titleSuffix: "en personne ?",
      description: "Rien ne remplace une visite guidée pour ressentir l'énergie qui règne à Be Bright.",
      buttonText: "Réserver une visite",
      imageAlt: "Aperçu du campus"
    },

    galleryHero: {
      titlePrefix: "Immersion au cœur de",
      titleHighlight: "notre campus",
      description: "Découvrez nos infrastructures modernes, nos espaces de jeu et les moments de vie qui font battre le cœur de Be Bright Bilingual Academy."
    },

    academicLevels: {
      sectionTitle: "Nos Cycles d'Enseignement",
      cycles: [
        { 
          title: "Maternelle / Nursery", 
          desc: "Éveil sensoriel, socialisation et initiation au bilinguisme par le jeu."
        },
        { 
          title: "Primaire / Primary", 
          desc: "Rigueur académique, pensée critique et maîtrise parfaite des deux langues."
        }
      ]
    },

    extraCurricular: {
      sectionTitle: "Activités Périscolaires",
      activities: [
        { name: "Arts Plastiques" },
        { name: "Musique & Éveil" },
        { name: "Sports & Yoga" },
        { name: "Initiation Coding" }
      ]
    },
    serviceFeatures: {
      canteen: {
        title: "Cantine Équilibrée",
        desc: "Des repas sains préparés quotidiennement pour une croissance optimale."
      },
      transport: {
        title: "Transport Sécurisé",
        desc: "Un service de ramassage scolaire couvrant les zones clés de la ville."
      },
      daycare: {
        title: "Garderie Étendue",
        desc: "Un accueil périscolaire flexible pour accompagner les parents actifs."
      }
    },
    servicesHero: {
      titlePrefix: "Un programme conçu pour",
      titleHighlight: "l'épanouissement",
      titleSuffix: ".",
      description: "De la maternelle au primaire, nous combinons l'excellence académique avec des activités périscolaires riches pour former les leaders de demain.",
      imageAlt: "Services éducatifs Be Bright"
    },
    contactPage: {
      sidebar: {
        contactsLabel: "Contacts",
        followLabel: "Suivez-nous",
        tagline: "L'excellence éducative au cœur de Douala. Rejoignez une communauté qui façonne l'avenir dès aujourd'hui."
      },
      form: {
        badge: "Nous rejoindre",
        headingPrefix: "Un projet avec",
        headingSuffix: "be bright ?",
        servicesTitle: "Services",
        services: ["Maternelle", "Primaire", "Cantine", "Transport", "Périscolaire", "Sport"],
        budgetTitle: "Votre Budget / Type d'inscription",
        budgets: ["Standard", "Premium", "Bourse d'études"],
        nameLabel: "Votre Nom",
        emailLabel: "Votre Adresse Email",
        detailsLabel: "Détails de votre demande ( Optionnel )",
        detailsPlaceholder: "Parlez-nous de vos besoins, de votre enfant...",
        submitButton: "Envoyer"
      }
    },

  },
  
  en: {
    // Traductions communes ou globales
    common: {
      explore: "Explore",
      contact: "Contact Us",
      loading: "Loading...",
    },
    // Composant Navbar
    navbar: {
      about: 'About Us',
      services: 'Services',
      admissions: 'Admissions Fees',
      blog: 'Blog',
      gallery: 'Gallery',
      contact: 'Contact Us',
      menu: 'Menu',
      close: 'Close',
      touch: 'Get in touch →',
      location: 'Location',
      hello: 'Say Hello'
    },
    // Page Accueil / Hero Slider & Caractéristiques
    home: {
      title: "Welcome to Be Bright",
      subtitle: "Excellence in Bilingual Education",
      view: "Campus View",
      
      // Éléments du composant AestheticSlider
      heroSlider: {
        buttons: {
          explore: "Explore Programs",
          virtualTour: "Virtual Tour"
        },
        slides: [
          {
            titlePrefix: "Find ",
            titleSuffix: "the school of your dreams",
            description: "Create your own path of artistic excellence. Our institution guides you to realize your vision and develop your unique aesthetic."
          },
          {
            titlePrefix: "Cultivate your ",
            titleSuffix: "creative potential",
            description: "Explore various artistic disciplines under the tutelage of experienced mentors. Learn to transform inspiration into tangible achievements."
          },
          {
            titlePrefix: "Join ",
            titleSuffix: "our community",
            description: "Connect with other creative minds, collaborate on innovative projects, and participate in a dynamic ecosystem that supports your growth."
          },
          {
            titlePrefix: "Relax ",
            titleSuffix: "in our environment",
            description: "Enjoy a space of relaxation and well-being designed to foster rejuvenation and inspiration."
          },
          {
            titlePrefix: "Live ",
            titleSuffix: "in our environment",
            description: "Discover a space designed to inspire and nurture your artistic growth."
          },
          {
            titlePrefix: "Enjoy ",
            titleSuffix: "our facilities",
            description: "Discover a space designed to offer you a high-quality experience and optimal comfort."
          },
          {
            titlePrefix: "Discover ",
            titleSuffix: "our living space",
            description: "Enjoy an environment designed to provide you with optimal comfort and a premium experience."
          }
        ]
      },

      // Éléments du composant Features
      featuresSection: {
        titlePrefix: "An education designed for ",
        titleHighlight: "the future",
        subtitle: "At Be Bright, we don't just teach. We inspire every student to discover their unique potential through four core pillars.",
        cards: {
          academic: {
            title: "Academic Excellence",
            desc: "A rigorous curriculum designed to stimulate critical thinking and success in national and international examinations."
          },
          bilingual: {
            title: "Bilingual Immersion",
            desc: "An environment where French and English naturally coexist for a perfect mastery of both languages."
          },
          artistic: {
            title: "Artistic Awakening",
            desc: "We believe art is essential for development. Our workshops encourage pure expression and creativity."
          },
          tech: {
            title: "Innovation & Tech",
            desc: "Integration of digital tools from an early age to prepare our students for future technological challenges."
          }
        }
      }
    },
    // Page About (Regroupe tous les composants de la page)
    about: {
      title: "About Us",
      description: "Be Bright Bilingual Academy trains the leaders of tomorrow...",
      
      // Éléments du composant AboutHero
      hero: {
        titlePrefix: "Excellence at the service of ",
        titleHighlight: "creativity",
        paragraph1: "Founded with the vision to transform the educational landscape, Be Bright Bilingual Academy is more than just a school. It is an incubator of talents where every child is encouraged to shine by their own light.",
        paragraph2: "Our unique bilingual approach combines international academic rigor with deep artistic awareness.",
        imageAlt: "Be Bright Academy Buildings"
      },
      
      // Éléments du composant AboutMission
      missionSection: {
        titlePrefix: "The pillars of our",
        titleHighlight: "educational commitment",
        subtitle: "A solid foundation to guide every student toward their full potential.",
        cards: {
          mission: {
            title: "Our Mission",
            desc: "To offer a stimulating bilingual environment that fosters innovation and leadership."
          },
          vision: {
            title: "Our Vision",
            desc: "To be the benchmark for academic excellence in Central Africa."
          },
          values: {
            title: "Our Values",
            desc: "Discipline, Creativity, Mutual Respect, and Daily Excellence."
          }
        }
      },

      // Éléments du composant AboutStats
      statsSection: {
        titlePrefix: "Discover our ",
        titleHighlight: "results",
        titleSuffix: " through a few key figures.",
        cards: {
          experience: "Years of Experience",
          success: "Success Rate",
          teachers: "Qualified Teachers",
          students: "Thriving Students",
        }
      }
    },
    // Composant MapComponent (Route management, mapping and timeline keys)
    mapComponent: {
      title: "Campus Navigation",
      subtitle: "Find your itinerary and explore Be Bright facilities",
      timeline: "Timeline",
      interactiveView: "Interactive View",
      campusName: "Be Bright Campus",
      searchPlaceholder: "Search for a room, building...",
      labels: {
        notifications: "Notifications",
        search: "Search",
        profile: "Profile",
        itinerary: "Itinerary",
        layers: "Layers",
        saved: "Saved",
        share: "Share"
      },
      directions: [
        "Main entrance of Be Bright Campus",
        "Follow the central path towards the administrative building",
        "Turn left just before the artistic workshops",
        "The technology lab is located on the first floor"
      ]
    },
    // Composant Footer
    footer: {
      description: "Educational excellence at the heart of creativity. We train the leaders of tomorrow in a bilingual and innovative environment.",
      titles: {
        navigation: "Navigation",
        programs: "Programs",
        contact: "Contact"
      },
      links: {
        about: "About Us",
        team: "Our Team",
        admissions: "Admissions & Fees",
        yearbook: "Yearbook",
        resources: "Useful Resources",
        primary: "Primary Cycle",
        arts: "Arts & Design",
        bilingual: "Bilingual Immersion",
        legal: "Legal Notice",
        privacy: "Privacy Policy"
      },
      address: "Douala, Cameroon <br /> Bonaberi Neighborhood"
    },

    admissionCTA: {
        title: "Ready to let your child shine?",
        description: "Download our complete brochure or get in touch with us for a guided campus tour.",
        buttons: {
            download: "Download brochure",
            contact: "Contact us"
    }
    },

    admissionHero: {
    titlePrefix: "Join our",
    titleHighlight: "educational",
    titleSuffix: "community.",
    description: "We welcome curious and creative students throughout the year. Discover our enrollment steps and invest in your child's bilingual future.",
    imageAlt: "Admission process at Be Bright"
    },

    admissionProcess: {
  sectionTitle: "Admission Process",
  steps: [
    { title: "Application Form", desc: "Fill out the registration form online or directly on-site at the campus." },
    { title: "Assessment Interview", desc: "Personal meeting with the management and review of the child's creative potential." },
    { title: "Final Validation", desc: "Official confirmation of admission and completion of initial enrollment fees." }
  ]
},

tuitionFees: {
  title: "Tuition Fees Schedule 2026-2027",
  headers: {
    level: "School Level",
    registration: "Registration",
    tuition: "Annual Tuition"
  },
  levels: [
    { name: "Maternelle / Nursery", registration: "50,000 FCFA", tuition: "350,000 FCFA" },
    { name: "Primaire / Primary", registration: "50,000 FCFA", tuition: "450,000 FCFA" }
  ]
},

bentoBlog: {
  journal: "Journal",
  viewAll: "View all updates",
  readMore: "Read more",
  exploreTopics: "Explore topics",
  articleBilingual: {
    tag: "Pedagogy . Immersion",
    date: "May 15",
    title: "Why choose early bilingualism?"
  },
  articleArt: {
    tag: "Academy . Awakening",
    title: "Art as a tool for learning",
    desc: "Discover how our music and painting workshops stimulate self-confidence and independence in our students..."
  },
  quickLinks: [
    "Balanced cafeteria menu",
    "School field trips calendar"
  ],
  articleVideo: {
    tag: "Immersion . 4 Min",
    title: "A typical day at the academy"
  },
  articleSuccess: {
    tag: "Success . 2026",
    badge: "TOP . RESULTS",
    title: "100% Exam Success Rate"
  },
  categories: ["Pedagogy", "Sports", "Sciences", "Visual Arts", "Bilingualism", "Events", "Parenting Advice"]
},

blogHero: {
  titlePrefix: "Latest news from",
  titleHighlight: "Be Bright",
  description: "Follow the events, educational projects, and key milestones that shape our students' daily lives."
},

featuredPost: {
  badge: "Featured",
  title: "A look back at the 2026 bilingual innovation week",
  description: "Our students explored brand-new ways of learning by bringing technology and artistic creativity together right in our labs.",
  readArticle: "Read article"
},

bentoGallery: {
      imageAlt: "Be Bright Infrastructure",
      items: [
        { text: "" }, // Index 0: Image (mediatech.jpeg)
        { text: "Media Library & Innovation" }, // Index 1: Pattern
        { text: "" }, // Index 2: Image (student.jpeg)
        { text: "" }, // Index 3: Image (relaxation.jpeg)
        { text: "Creative Spaces" }, // Index 4: Pattern
        { text: "" }, // Index 5: Image (room.jpeg)
        { text: "Moments of Life" }, // Index 6: Pattern
        { text: "" }, // Index 7: Image (suitespace.jpeg)
        { text: "" }, // Index 8: Image (toilet.jpeg)
        { text: "Modern Infrastructures" } // Index 9: Pattern
      ]
    },
    campusVideoCTA: {
      titlePrefix: "Ready to visit our",
      titleHighlight: "campus",
      titleSuffix: "in person?",
      description: "Nothing beats a guided tour to truly experience the vibrant energy at Be Bright.",
      buttonText: "Book a tour",
      imageAlt: "Campus overview"
    },

    galleryHero: {
      titlePrefix: "Immersion at the heart of",
      titleHighlight: "our campus",
      description: "Discover our modern infrastructures, playgrounds, and daily milestones that shape the vibrant life of Be Bright Bilingual Academy."
    },

    academicLevels: {
      sectionTitle: "Our Educational Cycles",
      cycles: [
        { 
          title: "Maternelle / Nursery", 
          desc: "Sensory awakening, socialization, and introduction to bilingualism through play."
        },
        { 
          title: "Primaire / Primary", 
          desc: "Academic rigor, critical thinking, and full mastery of both languages."
        }
      ]
    },
    extraCurricular: {
      sectionTitle: "Extracurricular Activities",
      activities: [
        { name: "Fine Arts" },
        { name: "Music & Awakening" },
        { name: "Sports & Yoga" },
        { name: "Intro to Coding" }
      ]
    },
    serviceFeatures: {
      canteen: {
        title: "Balanced Canteen",
        desc: "Healthy meals prepared daily to foster optimal growth and development."
      },
      transport: {
        title: "Safe Transport",
        desc: "A reliable school bus service covering key areas across the city."
      },
      daycare: {
        title: "Extended Daycare",
        desc: "A flexible after-school care system designed to support busy parents."
      }
    },
    servicesHero: {
      titlePrefix: "A curriculum designed for",
      titleHighlight: "fulfillment",
      titleSuffix: ".",
      description: "From nursery to primary school, we combine academic excellence with rich extracurricular activities to shape the leaders of tomorrow.",
      imageAlt: "Be Bright educational services"
    },
    contactPage: {
      sidebar: {
        contactsLabel: "Contacts",
        followLabel: "Follow us",
        tagline: "Educational excellence in the heart of Douala. Join a community shaping the future today."
      },
      form: {
        badge: "Join us",
        headingPrefix: "A project with",
        headingSuffix: "be bright?",
        servicesTitle: "Services",
        services: ["Nursery", "Primary", "Cafeteria", "Transport", "Extracurricular", "Sports"],
        budgetTitle: "Your Budget / Enrollment Type",
        budgets: ["Standard", "Premium", "Scholarship"],
        nameLabel: "Your Name",
        emailLabel: "Your Email Address",
        detailsLabel: "Project Details ( Optional )",
        detailsPlaceholder: "Tell us about your needs, your child...",
        submitButton: "Send"
      }
    },
  },
  

};

export type Dictionary = typeof dictionaries.fr;