// @/context/dictionaries.ts

import { ACADEMY_MEDIA } from "@/config/media";

export const dictionaries = {
fr: {
    // Traductions communes ou globales
    common: {
      explore: "Explorer",
      contact: "Contactez-Nous",
      loading: "Chargement...",
    },
    // Composant Navbar
    navbar: {
      about: 'À Propos',
      services: 'Services',
      admissions: 'Frais D\'Admission',
      blog: 'Blog',
      gallery: 'Galerie',
      contact: 'Contactez-Nous',
      menu: 'Menu',
      close: 'Fermer',
      touch: 'Entrer En Contact →',
      location: 'Localisation',
      hello: 'Dis Bonjour'
    },
    // Page Accueil / Hero Slider & Caractéristiques
    home: {
      title: "Bienvenue À Be Bright",
      subtitle: "L'Excellence De L'Éducation Bilingue",
      view: "Vue Du Campus",
      
      // Éléments du composant AestheticSlider
      heroSlider: {
        buttons: {
          explore: "Explorer Les Programmes",
          virtualTour: "Visite Virtuelle"
        },
        slides: [
          {
            titlePrefix: "Trouvez ",
            titleSuffix: "L'École De Vos Rêves",
            description: "Créez Votre Propre Parcours D'Excellence Artistique. Notre Institution Vous Guide Pour Concrétiser Votre Vision Et Développer Votre Esthétique Unique."
          },
          {
            titlePrefix: "Cultivez Votre ",
            titleSuffix: "Potentiel Créatif",
            description: "Explorez Diverses Disciplines Artistiques Sous La Tutelle De Mentors Expérimentés. Apprenez À Transformer L'Inspiration En Réalisations Tangibles."
          },
          {
            titlePrefix: "Rejoignez ",
            titleSuffix: "Notre Communauté",
            description: "Connectez-Vous Avec D'Autres Esprits Créatifs, Collaborez Sur Des Projets Innovants Et Participez À Un Écosystème Dynamique Qui Soutient Votre Croissance."
          },
          {
            titlePrefix: "Détendez-Vous ",
            titleSuffix: "Dans Notre Environnement",
            description: "Profitez D'Un Espace De Détente Et De Bien-Être Conçu Pour Favoriser La Relaxation Et L'Inspiration."
          },
          {
            titlePrefix: "Vivez ",
            titleSuffix: "Dans Notre Environnement",
            description: "Découvrez Un Espace Conçu Pour Inspirer Et Favoriser Votre Croissance Artistique."
          },
          {
            titlePrefix: "Profitez ",
            titleSuffix: "De Nos Installations",
            description: "Découvrez Un Espace Conçu Pour Vous Offrir Une Expérience De Qualité Et Un Confort Optimal."
          },
          {
            titlePrefix: "Découvrez ",
            titleSuffix: "Notre Espace De Vie",
            description: "Profitez D'Un Environnement Conçu Pour Vous Offrir Un Confort Optimal Et Une Expérience De Qualité."
          }
        ]
      },

      // Éléments du composant Features
      featuresSection: {
        titlePrefix: "Une Éducation Pensée Pour La Formation Professionnelle Qui Transforme.",
        titleHighlight: "La Créativité En Compétences Concrètes",
        subtitle: "À Be Bright, Nous Ne Nous Contentons Pas D'Enseigner. Nous Inspirons Chaque Élève À Découvrir Son Potentiel Unique À Travers Quatre Piliers Fondamentaux.",
        cards: {
          academic: {
            title: "Excellence Académique",
            desc: "Un Programme Rigoureux Conçu Pour Stimuler La Pensée Critique Et La Réussite Aux Examens Nationaux Et Internationaux."
          },
          bilingual: {
            title: "Immersion Bilingue",
            desc: "Un Environnement Où Le Français Et L'Anglais Se Côtoient Naturellement Pour Une Maîtrise Parfaite Des Deux Langues."
          },
          artistic: {
            title: "Éveil Artistique",
            desc: "Nous Croyons Que L'Art Est Essentiel Au Développement. Nos Ateliers Encouragent L'Expression Et La Créativité Pure."
          },
          tech: {
            title: "Innovation & Tech",
            desc: "Intégration Des Outils Numériques Dès Le Plus Jeune Âge Pour Préparer Nos Élèves Aux Défis Technologiques Futurs."
          }
        }
      }
    },
    // Page About (Regroupe tous les composants de la page)
    about: {
      title: "À Propos De Nous",
      description: "Be Bright Bilingual Academy Forme Les Leaders De Demain...",
      
      // Éléments du composant AboutHero
      hero: {
        titlePrefix: "L'Excellence Au Service De La ",
        titleHighlight: "Créativité",
        paragraph1: "À La Be Bright Bilingual Academy, La Formation Professionnelle Dote Nos Apprenants De Compétences Pratiques Et Immédiatement Opérationnelles Dans Les Domaines De La Musique, De La Couture, Des Arts Et De L'Artisanat, De L'Informatique, Et Bien Plus Encore. Nous Combinons Une Formation Pratique Avec Des Applications Concrètes À Travers Des Ateliers Guidés Et Un Apprentissage Par Projet.",
        paragraph2: "Nos Apprenants Explorent L'Ingénierie Du Son Et La Performance Scénique, Le Design De Mode, La Haute Couture, Les Arts Créatifs Et L'Artisanat, Ainsi Que Les Bases De L'Informatique, Le Tout Enseigné Par Des Professionnels Expérimentés Dans Des Studios Et Des Laboratoires Parfaitement Équipés. Notre Objectif Est Simple : Transformer La Créativité Et L'Intérêt Technique En Talents Employables, En Donnant À Chaque Apprenant La Confiance Et Le Portfolio Nécessaires Pour Se Lancer Dans L'Apprentissage Et L'Entrepreneuriat Dans Leurs Domaines De Prédilection.",
        imageAlt: "Bâtiments De Be Bright Academy"
      },
      
      // Éléments du composant AboutMission
      missionSection: {
        titlePrefix: "Les Piliers De Notre",
        titleHighlight: "Engagement Éducatif",
        subtitle: "À La Be Bright Bilingual Academy, La Formation Professionnelle Dote Nos Apprenants De Compétences Pratiques Et Immédiatement Opérationnelles Dans Les Domaines De La Musique, De La Couture, Des Arts Et De L'Artisanat, De L'Informatique, Et Bien Plus Encore. Nous Combinons Une Formation Pratique Avec Des Applications Concrètes À Travers Des Ateliers Guidés Et Un Apprentissage Par Projet. Nos Apprenants Explorent L'Ingénierie Du Son Et La Performance Scénique, Le Design De Mode, La Haute Couture, Les Arts Créatifs Et L'Artisanat, Ainsi Que Les Bases De L'Informatique, Le Tout Enseigné Par Des Professionnels Expérimentés Dans Des Studios Et Des Laboratoires Parfaitement Équipés. Notre Objectif Est Simple : Transformer La Créativité Et L'Intérêt Technique En Talents Employables, En Donnant À Chaque Apprenant La Confiance Et Le Portfolio Nécessaires Pour Se Lancer Dans L'Apprentissage Et L'Entrepreneuriat Dans Leurs Domaines De Prédilection.",
        cards: {
          mission: {
            title: "Notre Mission",
            desc: "Offrir Un Environnement Bilingue Stimulant Qui Favorise L'Innovation Et Le Leadership."
          },
          vision: {
            title: "Notre Vision",
            desc: "Notre Vision : Offrir Une Éducation De Qualité Et Inclusive Pour Révéler Les Potentiels Et Construire Un Avenir Plus Radieux À Nos Apprenants.Notre Mission Est Aussi De Développer Leur Confiance, Leur Créativité, Leur Esprit D'Innovation, Leurs Compétences Pratiques Et Leur Sens Des Responsabilités. Ainsi Armés, Ils Pourront S'Épanouir Dans Un Monde En Constante Évolution Et Transformer Positivement Leurs Communautés."
          },
          values: {
            title: "Nos Valeurs",
            desc: "Discipline, Créativité, Respect Mutuel Et Excellence Au Quotidien."
          }
        }
      },

      // Éléments du composant AboutStats
      statsSection: {
        titlePrefix: "Découvrez Nos ",
        titleHighlight: "Résultats",
        titleSuffix: " En Quelques Chiffres Clés.",
        cards: {
          experience: "Ans D'Expérience",
          success: "Taux De Réussite",
          teachers: "Enseignants Qualifiés",
          students: "Élèves Épanouis",
        }
      }
    },
    // Composant MapComponent (Gestion d'itinéraire, cartographie et fil d'ariane)
    mapComponent: {
      title: "Navigation Du Campus",
      subtitle: "Trouvez Votre Itinéraire Et Explorez Les Locaux De Be Bright",
      timeline: "Chronologie",
      interactiveView: "Vue Interactive",
      campusName: "Be Bright Campus",
      searchPlaceholder: "Rechercher Une Salle, Un Bâtiment...",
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
        "Douala - Bonabéri, En Face De La Brigade De Recherche De Ndobo",
        "Dans La Rue De La Maison Verte",
        "En Allant Vers Bona Bome.",
        "Entrée Principale Du Campus Be Bright"
      ]
    },
    // Composant Footer
    footer: {
      description: "L'Excellence Éducative Au Cœur De La Créativité. Nous Formons Les Leaders De Demain Dans Un Environnement Bilingue Et Innovant.",
      titles: {
        navigation: "Navigation",
        programs: "Programmes",
        contact: "Contact"
      },
      links: {
        about: "À Propos De Nous",
        team: "Notre Équipe",
        admissions: "Admissions & Frais",
        yearbook: "Yearbook",
        resources: "Ressources Utiles",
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
      title: "Prêt À Faire Briller Votre Enfant ?",
      description: "Téléchargez Notre Brochure Complète Ou Contactez-Nous Pour Une Visite Guidée Du Campus.",
      buttons: {
        download: "Télécharger Le Dossier",
        contact: "Nous Contacter"
      }
    },
    admissionHero: {
      titlePrefix: "Rejoignez Notre",
      titleHighlight: "Communauté",
      titleSuffix: "Éducative.",
      description: "Nous Accueillons Des Élèves Curieux Et Créatifs Tout Au Long De L'Année. Découvrez Nos Modalités D'Inscription Et Investissez Dans L'Avenir Bilingue De Votre Enfant.",
      imageAlt: "Processus D'Admission À Be Bright"
    },

    admissionProcess: {
      sectionTitle: "Processus D'Admission",
      steps: [
        { title: "Dossier D'Inscription", desc: "Remplissez Le Formulaire D'Inscription En Ligne Ou Sur Place Au Sein Du Campus." },
        { title: "Entretien D'Évaluation", desc: "Rencontre Personnalisée Avec La Direction Et Analyse Du Potentiel Créatif De L'Enfant." },
        { title: "Validation Finale", desc: "Confirmation Officielle De L'Admission Et Finalisation Des Frais Initiaux." }
      ]
    },
    tuitionFees: {
      title: "Grille Des Frais Scolaires 2026-2027",
      headers: {
        level: "Niveau Scolaire",
        registration: "Inscription",
        tuition: "Scolarité Annuelle"
      },
      levels: [
        { name: "Maternelle / Nursery", registration: "50 000 FCFA", tuition: "370 000 FCFA" },
        { name: "Primaire / Primary", registration: "50 000 FCFA", tuition: "350 000 FCFA" },
        { name: "Primaire 6", registration: "50 000 FCFA", tuition: "450 000 FCFA" }
      ]
    },

  bentoBlog: {
  journal: "Journal",
  viewAll: "Voir Toute L'Actualité",
  readMore: "Lire Plus",
  exploreTopics: "Explorer Les Thématiques",
  articleBilingual: {
    tag: "Pédagogie . Immersion",
    date: "15 Mai",
    title: "Pourquoi Choisir Le Bilinguisme Précoce ?"
  },
  articleArt: {
    tag: "Académie . Éveil",
    title: "L'Art Comme Vecteur D'Apprentissage",
    desc: "Découvrez Comment Nos Ateliers De Peinture Et De Musique Stimulent La Confiance En Soi Et L'Autonomie De Nos Élèves..."
  },
  quickLinks: [
    "Menu Équilibré De La Cantine",
    "Calendrier Des Sorties Scolaires"
  ],
  articleVideo: {
    tag: "Immersion . 4 Min",
    title: "Une Journée Type À L'Académie"
  },
  // Remplacement par l'atelier Maçonnerie avec vidéo
  articleMasonry: {
    tag: "Pratique . Terrain",
    title: "L'Art De Bâtir : Atelier Maçonnerie",
    videoSrc: ACADEMY_MEDIA.videos.activity // Référence directe à votre média
  },
  articleSuccess: {
    tag: "Succès . 2026",
    badge: "TOP . RÉSULTATS",
    title: "100% De Réussite Aux Examens"
  },
  categories: ["Pédagogie", "Sports", "Sciences", "Arts Plastiques", "Bilinguisme", "Événements", "Conseils Parents"]
},
    blogHero: {
      titlePrefix: "L'Actualité De",
      titleHighlight: "Be Bright",
      description: "Suivez Les Événements, Les Projets Pédagogiques Et Les Moments Forts Qui Rythment La Vie De Nos Élèves."
    },

    featuredPost: {
      badge: "À La Une",
      title: "Retour Sur La Semaine De L'Innovation Bilingue 2026",
      description: "Nos Élèves Ont Exploré De Nouvelles Manières D'Apprendre En Combinant Technologie Et Créativité Artistique Au Cœur De Nos Laboratoires.",
      readArticle: "Lire L'Article"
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
        { text: "Moments De Vie" }, // Index 6: Pattern
        { text: "" }, // Index 7: Image (suitespace.jpeg)
        { text: "" }, // Index 8: Image (toilet.jpeg)
        { text: "Infrastructures Modernes" } // Index 9: Pattern
      ]
    },

    campusVideoCTA: {
      titlePrefix: "Prêt À Visiter Notre",
      titleHighlight: "Campus",
      titleSuffix: "En Personne ?",
      description: "Rien Ne Remplace Une Visite Guidée Pour Ressentir L'Énergie Qui Règne À Be Bright.",
      buttonText: "Réserver Une Visite",
      imageAlt: "Aperçu Du Campus"
    },

    galleryHero: {
      titlePrefix: "Immersion Au Cœur De",
      titleHighlight: "Notre Campus",
      description: "Découvrez Nos Infrastructures Modernes, Nos Espaces De Jeu Et Les Moments De Vie Qui Font Battre Le Chœur De Be Bright Bilingual Academy."
    },

    academicLevels: {
      sectionTitle: "Nos Cycles D'Enseignement",
      cycles: [
        { 
          title: "Maternelle / Nursery", 
          desc: "Éveil Sensoriel, Socialisation Et Initiation Au Bilinguisme Par Le Jeu."
        },
        { 
          title: "Primaire / Primary", 
          desc: "Rigueur Académique, Pensée Critique Et Maîtrise Parfaite Des Deux Langues."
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
    hero: {
      slogan: "Where Bright Futures Begin!",
      introduction: "At B Bright School, We Use Modern 21st Century Teaching Techniques To Raise Confident, Intelligent, Creative, And Disciplined Learners Ready For The Future."
    },

    // --- Clés existantes (inchangées) et nouvelles fonctionnalités ajoutées ---
    serviceFeatures: {
      canteen: {
        title: "Balanced Canteen",
        desc: "Healthy Meals Prepared Daily To Foster Optimal Growth And Development."
      },
      transport: {
        title: "Safe Transport",
        desc: "A Reliable School Bus Service Covering Key Areas Across The City."
      },
      daycare: {
        title: "Extended Daycare",
        desc: "A Flexible After-School Care System Designed To Support Busy Parents."
      },
      // --- Nouvelles clés ajoutées en parfaite cohérence ---
      pedagogy: {
        title: "Digitalized Teaching",
        desc: "Modern, Learner-Centered Teaching Techniques Utilizing Digital Tools For The 21st Century."
      },
      classSize: {
        title: "Limited Class Size",
        desc: "Small Class Environments To Ensure Personalized Attention And Effective Learning."
      },
      staff: {
        title: "Qualified Teachers",
        desc: "Highly Qualified, Experienced, And Deeply Caring Educators Dedicated To Student Success."
      },
      activities: {
        title: "Extra-Curricular Activities",
        desc: "Engaging Programs Designed To Discover Talents And Build Long-Term Competence."
      },
      formation: {
        title: "Academic & Moral Excellence",
        desc: "An Exceptional Balanced Formation Focused On Both Intellectual And Strong Moral Values."
      }
    },

    // --- Textes de fin ---
    cta: {
      closing: "At B Bright School, Every Child Is Guided To Learn, Grow, Excel, And Shine.",
      enrollment: "Enroll Your Child Today For Quality Education And A Brighter Future!"
    },
    servicesHero: {
      titlePrefix: "Un Programme Conçu Pour",
      titleHighlight: "L'Épanouissement",
      titleSuffix: ".",
      description: "De La Maternelle Au Primaire, Nous Combinons L'Excellence Académique Avec Des Activités Périscolaires Riches Pour Former Les Leaders De Demain.",
      imageAlt: "Services Éducatifs Be Bright"
    },
    contactPage: {
      sidebar: {
        contactsLabel: "Contacts",
        followLabel: "Suivez-Nous",
        tagline: "L'Excellence Éducative Au Cœur De Douala. Rejoignez Une Communauté Qui Façonne L'Avenir Dès Aujourd'hui."
      },
      form: {
        badge: "Nous Rejoindre",
        headingPrefix: "Un Projet Avec",
        headingSuffix: "Be Bright ?",
        servicesTitle: "Services",
        services: ["Maternelle", "Primaire", "Cantine", "Transport", "Périscolaire", "Sport"],
        budgetTitle: "Votre Budget / Type D'Inscription",
        budgets: ["Standard", "Premium", "Bourse D'Études"],
        nameLabel: "Votre Nom",
        emailLabel: "Votre Adresse Email",
        detailsLabel: "Détails De Votre Demande ( Optionnel )",
        detailsPlaceholder: "Parlez-Nous De Vos Besoins, De Votre Enfant...",
        submitButton: "Envoyer"
      }
    },

    whyChooseBBright: {
      hero: {
        slogan: "Là Où Les Esprits Brillants S'Éveillent !",
        subtitle: "Bâtir Des Esprits Brillants Pour Un Avenir Radieux",
        introduction: "À La B Bright School, L'Éducation Va Bien Au-Delà De La Salle De Classe. Nous Préparons Nos Apprenants À Réussir Avec Confiance Dans Le Monde Moderne Grâce À Des Approches Pédagogiques Innovantes, Centrées Sur L'Enfant Et Adaptées Au 21e Siècle. Notre École Associe L'Excellence Académique, La Discipline, La Créativité, La Technologie Et Les Valeurs Morales Pour Former Des Apprenants Confiants, Intelligents Et Responsables, Prêts À Relever Les Défis De Demain."
      },
      title: "Pourquoi Choisir La B Bright School ?",
      pillars: {
        techniques: {
          title: "Techniques D'Enseignement Du 21e Siècle",
          desc: "Nous Utilisons Des Méthodes Pédagogiques Modernes Et Interactives Qui Rendent L'Apprentissage Pratique, Captivant Et Significatif.",
          points: [
            "Apprentissage Numérisé Et Soutenu Par La Technologie",
            "Enseignement Actif Et Centré Sur L'Apprenant",
            "Activités Axées Sur L'Esprit Critique Et La Résolution De Problèmes",
            "Projets De Créativité Et D'Innovation",
            "Recherche Et Apprentissage Collaboratif",
            "Pédagogie Différenciée Pour Répondre Aux Besoins De Chaque Enfant"
          ]
        },
        teachers: {
          title: "Enseignants Hautement Qualifiés Et Passionnés",
          desc: "Nos Enseignants S'Engagent À Faire Ressortir Le Meilleur De Chaque Apprenant Grâce À Un Accompagnement Continu, De La Motivation Et Une Attention Personnalisée."
        },
        results: {
          title: "Des Apprenants De Qualité, Des Résultats D'Excellence",
          desc: "La B Bright School Forme Des Apprenants Qui Se Démarquent Partout Où Ils Vont, Car Ils Sont Éduqués Avec Excellence, Confiance Et Détermination. Ils Sont :",
          points: [
            "Des Communicateurs Fluides Et Confiants",
            "Des Penseurs Créatifs Et Aptes À Résoudre Des Problèmes",
            "Des Citoyens Disciplinés Et Respectueux",
            "Éveillés Au Numérique Et Ouverts Sur Le Monde",
            "Solides Sur Le Plan Académique Et Droits Sur Le Plan Moral"
          ]
        },
        environment: {
          title: "Un Cadre D'Apprentissage Propice",
          desc: "Nous Offrons Un Environnement Sécurisé, Bienveillant Et Stimulant Où Chaque Enfant Se Sent Valorisé, Inspiré Et Motivé À Apprendre."
        },
        holistic: {
          title: "Éducation Holistique",
          desc: "Le Développement Global De L'Enfant Est Au Cœur De Notre Mission : Sur Les Plans Académique, Social, Moral, Physique Et Émotionnel."
        }
      },
      cta: {
        tagline: "À La B Bright School, Nous Ne Nous Contentons Pas D'Instruire Les Enfments… Nous Préparons Les Futurs Leaders.",
        closing: "Offrez À Votre Enfant L'Opportunité D'Apprendre, De Grandir, De Briller Et De Réussir Dans Une École Où L'Excellence Est Une Tradition.",
        enrollment: "Inscrivez Votre Enfant Dès Aujourd'hui Pour Une Éducation De Qualité Et Un Avenir Plus Radieux !"
      }
    },

    aboutInstitution: {
      tagline: "Excellence Académique & Maîtrise Professionnelle",
      titlePrefix: "Un Parcours Transformateur À La ",
      titleHighlight: "Be Bright Bilingual Academy",
      vocationsTitle: "Découvrez Nos Différents Pôles De Spécialités Professionnelles Et Vocations",
      paragraphs: [
        "À La Be Bright Bilingual Academy, La Formation Professionnelle Dote Nos Apprenants De Compétences Pratiques Et Immédiatement Opérationnelles Dans Les Domaines De La Musique, De La Couture, Des Arts, De L'Artisanat, De L'Informatique, Et Bien Plus Encore. Nous Combinons Une Formation Pratique Avec Des Applications Concrètes À Travers Des Ateliers Guidés Et Un Apprentissage Par Projet.",
        "Nos Apprenants Explorent L'Ingénierie Du Son Et La Performance Scénique, Le Design De Mode, La Haute Couture, Les Arts Créatifs Et L'Artisanat, Ainsi Que Les Bases De L'Informatique, Le Tout Enseigné Par Des Professionnels Expérimentés Dans Des Studios Et Des Laboratoires Parfaitement Équipés.",
        "Notre Objectif Est Simple : Transformer La Créativité Et L'Intérêt Technique En Talents Employables, En Donnant À Chaque Apprenant La Confiance Et Le Portfolio Nécessaires Pour Se Lancer Dans L'Apprentissage Et L'Entrepreneuriat Dans Leurs Domaines De Prédilection."
      ],
      stats: {
        music: "Son & Musique",
        fashion: "Mode & Couture",
        arts: "Arts & Artisanat",
        tech: "Bases De L'Informatique"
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
      touch: 'Get In Touch →',
      location: 'Location',
      hello: 'Say Hello'
    },
    // Page Accueil / Hero Slider & Caractéristiques
    home: {
      title: "Welcome To Be Bright",
      subtitle: "Excellence In Bilingual Education",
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
            titleSuffix: "The School Of Your Dreams",
            description: "Create Your Own Path Of Artistic Excellence. Our Institution Guides You To Realize Your Vision And Develop Your Unique Aesthetic."
          },
          {
            titlePrefix: "Cultivate Your ",
            titleSuffix: "Creative Potential",
            description: "Explore Various Artistic Disciplines Under The Tutelage Of Experienced Mentors. Learn To Transform Inspiration Into Tangible Achievements."
          },
          {
            titlePrefix: "Join ",
            titleSuffix: "Our Community",
            description: "Connect With Other Creative Minds, Collaborate On Innovative Projects, And Participate In A Dynamic Ecosystem That Supports Your Growth."
          },
          {
            titlePrefix: "Relax ",
            titleSuffix: "In Our Environment",
            description: "Enjoy A Space Of Relaxation And Well-Being Designed To Foster Rejuvenation And Inspiration."
          },
          {
            titlePrefix: "Live ",
            titleSuffix: "In Our Environment",
            description: "Discover A Space Designed To Inspire And Nurture Your Artistic Growth."
          },
          {
            titlePrefix: "Enjoy ",
            titleSuffix: "Our Facilities",
            description: "Discover A Space Designed To Offer You A High-Quality Experience And Optimal Comfort."
          },
          {
            titlePrefix: "Discover ",
            titleSuffix: "Our Living Space",
            description: "Enjoy An Environment Designed To Provide You With Optimal Comfort And A Premium Experience."
          }
        ]
      },

      // Éléments du composant Features
      featuresSection: {
        titlePrefix: "Vocational  Education That Turns Creativity Into ",
        titleHighlight: "Career-Ready Skills",
        subtitle: "At Be Bright, We Don't Just Teach. We Inspire Every Student To Discover Their Unique Potential Through Four Core Pillars.",
        cards: {
          academic: {
            title: "Academic Excellence",
            desc: "A Rigorous Curriculum Designed To Stimulate Critical Thinking And Success In National And International Examinations."
          },
          bilingual: {
            title: "Bilingual Immersion",
            desc: "An Environment Where French And English Naturally Coexist For A Perfect Mastery Of Both Languages."
          },
          artistic: {
            title: "Artistic Awakening",
            desc: "We Believe Art Is Essential For Development. Our Workshops Encourage Pure Expression And Creativity."
          },
          tech: {
            title: "Innovation & Tech",
            desc: "Integration Of Digital Tools From An Early Age To Prepare Our Students For Future Technological Challenges."
          }
        }
      }
    },
    // Page About (Regroupe tous les composants de la page)
    about: {
      title: "About Us",
      description: "Be Bright Bilingual Academy Trains The Leaders Of Tomorrow...",
      
      // Éléments du composant AboutHero
      hero: {
        titlePrefix: "Excellence At The Service Of ",
        titleHighlight: "Creativity",
        paragraph1: "At Be Bright Bilingual Academy, Vocational Education Equips Our Learners With Practical Career - Ready Skills In Music, Sewing, Arts And Crafts IT And More. We Blend Hands-On Training With Real-World Application Through Guided Workshops And Project - Based Learning. Our Learners Explore Sound Engineering And Performance, Fashion Design, Tailoring, Creative Arts And Craft And Foundation To IT Skills All Taught By Experienced Practitioners In Well Equipped Studios And Labs.",
        paragraph2: "Our Goal Is Simple: To Turn Creativity And Technical Interest Into Employable Talent, Giving Every Learner The Confidence And Portfolio To Pursue Apprenticeship And Entrepreneurship In Their Chosen Fields Of Interest.",
        imageAlt: "Be Bright Academy Buildings"
      },
      
      // Éléments du composant AboutMission
      missionSection: {
        titlePrefix: "The Pillars Of Our",
        titleHighlight: "Educational Commitment",
        subtitle: "Building Bright Minds For a Brilliant Future At B Bright School, Education Goes Beyond The Classroom. We Prepare Learners To Succeed Confidently In The Modern World Through Innovative, Child-Centered, And 21st Century Teaching Approaches. Our School Combines Academic Excellence, Discipline, Creativity, Technology, And Moral Values To Produce Confident, Intelligent, And Responsible Learners Ready To Face The Challenges Of Tomorrow.",
        cards: {
          mission: {
            title: "Our Mission",
            desc: "To Offer A Stimulating Bilingual Environment That Fosters Innovation And Leadership."
          },
          vision: {
            title: "Our Vision",
            desc: "Our Vision Is To Provide Inclusive Quality Education That Unlocks Potentials And Build A Brighter Future For Our Learners. We Also Have A Vision To Cultivate Confidence, Creativity, Innovation, Practical Skills And  A Sense Of Responsibility In Our Learners To Enable Them Thrive In A Changing World And To Positively Impact Their Communities."
          },
          values: {
            title: "Our Values",
            desc: "Discipline, Creativity, Mutual Respect, And Daily Excellence."
          }
        }
      },

      // Éléments du composant AboutStats
      statsSection: {
        titlePrefix: "Discover Our ",
        titleHighlight: "Results",
        titleSuffix: " Through A Few Key Figures.",
        cards: {
          experience: "Years Of Experience",
          success: "Success Rate",
          teachers: "Qualified Teachers",
          students: "Thriving Students",
        }
      }
    },
    // Composant MapComponent (Route management, mapping and timeline keys)
    mapComponent: {
      title: "Campus Navigation",
      subtitle: "Find Your Itinerary And Explore Be Bright Facilities",
      timeline: "Timeline",
      interactiveView: "Interactive View",
      campusName: "Be Bright Campus",
      searchPlaceholder: "Search For A Room, Building...",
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
        "Douala - Bonaberi Opposite Brigade De Recherche Ndobo",
        "Along The Street Of Maison Verre",
        "Heading Towards Bona Bome.",
        "Main Entrance Of Be Bright Campus"
      ]
    },
    // Composant Footer
    footer: {
      description: "Educational Excellence In The Heart Of Creativity. We Train The Leaders Of Tomorrow In A Bilingual And Innovative Environment.",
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
      title: "Ready To Let Your Child Shine?",
      description: "Download Our Complete Brochure Or Get In Touch With Us For A Guided Campus Tour.",
      buttons: {
        download: "Download Brochure",
        contact: "Contact Us"
      }
    },

    admissionHero: {
      titlePrefix: "Join Our",
      titleHighlight: "Educational",
      titleSuffix: "Community.",
      description: "We Welcome Curious And Creative Students Throughout The Year. Discover Our Enrollment Steps And Invest In Your Child's Bilingual Future.",
      imageAlt: "Admission Process At Be Bright"
    },

    admissionProcess: {
      sectionTitle: "Admission Process",
      steps: [
        { title: "Application Form", desc: "Fill Out The Registration Form Online Or Directly On-Site At The Campus." },
        { title: "Assessment Interview", desc: "Personal Meeting With The Management And Review Of The Child's Creative Potential." },
        { title: "Final Validation", desc: "Official Confirmation Of Admission And Completion Of Initial Enrollment Fees." }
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
        { name: "Maternelle / Nursery", registration: "50,000 FCFA", tuition: "370,000 FCFA" },
        { name: "Primaire / Primary", registration: "50,000 FCFA", tuition: "350,000 FCFA" },
        { name: "Primaire 6", registration: "50,000 FCFA", tuition: "450,000 FCFA" }
      ]
    },

  bentoBlog: {
  journal: "Journal",
  viewAll: "View All Updates",
  readMore: "Read More",
  exploreTopics: "Explore Topics",
  articleBilingual: {
    tag: "Pedagogy . Immersion",
    date: "May 15",
    title: "Why Choose Early Bilingualism?"
  },
  articleArt: {
    tag: "Academy . Awakening",
    title: "Art As A Tool For Learning",
    desc: "Discover How Our Music And Painting Workshops Stimulate Self-Confidence And Independence In Our Students..."
  },
  quickLinks: [
    "Balanced Cafeteria Menu",
    "School Field Trips Calendar"
  ],
  articleVideo: {
    tag: "Immersion . 4 Min",
    title: "A Typical Day At The Academy"
  },
  // Ajout de la clé manquante pour le composant
  articleMasonry: {
    tag: "Practical . Field",
    title: "The Art Of Building: Masonry Workshop"
  },
  articleSuccess: {
    tag: "Success . 2026",
    badge: "TOP . RESULTS",
    title: "100% Exam Success Rate"
  },
  categories: ["Pedagogy", "Sports", "Sciences", "Visual Arts", "Bilingualism", "Events", "Parenting Advice"]
},

    blogHero: {
      titlePrefix: "Latest News From",
      titleHighlight: "Be Bright",
      description: "Follow The Events, Educational Projects, And Key Milestones That Shape Our Students' Daily Lives."
    },

    featuredPost: {
      badge: "Featured",
      title: "A Look Back At The 2026 Bilingual Innovation Week",
      description: "Our Students Explored Brand-New Ways Of Learning By Bringing Technology And Artistic Creativity Together Right In Our Labs.",
      readArticle: "Read Article"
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
        { text: "Moments Of Life" }, // Index 6: Pattern
        { text: "" }, // Index 7: Image (suitespace.jpeg)
        { text: "" }, // Index 8: Image (toilet.jpeg)
        { text: "Modern Infrastructures" } // Index 9: Pattern
      ]
    },
    campusVideoCTA: {
      titlePrefix: "Ready To Visit Our",
      titleHighlight: "Campus",
      titleSuffix: "In Person?",
      description: "Nothing Beats A Guided Tour To Truly Experience The Vibrant Energy At Be Bright.",
      buttonText: "Book A Tour",
      imageAlt: "Campus Overview"
    },

    galleryHero: {
      titlePrefix: "Immersion At The Heart Of",
      titleHighlight: "Our Campus",
      description: "Discover Our Modern Infrastructures, Playgrounds, And Daily Milestones That Shape The Vibrant Life Of Be Bright Bilingual Academy."
    },

    academicLevels: {
      sectionTitle: "Our Educational Cycles",
      cycles: [
        { 
          title: "Maternelle / Nursery", 
          desc: "Sensory Awakening, Socialization, And Introduction To Bilingualism Through Play."
        },
        { 
          title: "Primaire / Primary", 
          desc: "Academic Rigor, Critical Thinking, And Full Mastery Of Both Languages."
        }
      ]
    },
    extraCurricular: {
      sectionTitle: "Extracurricular Activities",
      activities: [
        { name: "Fine Arts" },
        { name: "Music & Awakening" },
        { name: "Sports & Yoga" },
        { name: "Intro To Coding" }
      ]
    },
    hero: {
      slogan: "Where Bright Futures Begin!",
      introduction: "At B Bright School, We Use Modern 21st Century Teaching Techniques To Raise Confident, Intelligent, Creative, And Disciplined Learners Ready For The Future."
    },
    serviceFeatures: {
      canteen: {
        title: "Balanced Canteen",
        desc: "Healthy Meals Prepared Daily To Foster Optimal Growth And Development."
      },
      transport: {
        title: "Safe Transport",
        desc: "A Reliable School Bus Service Covering Key Areas Across The City."
      },
      daycare: {
        title: "Extended Daycare",
        desc: "A Flexible After-School Care System Designed To Support Busy Parents."
      },
      // --- Nouvelles clés ajoutées en parfaite cohérence ---
      pedagogy: {
        title: "Digitalized Teaching",
        desc: "Modern, Learner-Centered Teaching Techniques Utilizing Digital Tools For The 21st Century."
      },
      classSize: {
        title: "Limited Class Size",
        desc: "Small Class Environments To Ensure Personalized Attention And Effective Learning."
      },
      staff: {
        title: "Qualified Teachers",
        desc: "Highly Qualified, Experienced, And Deeply Caring Educators Dedicated To Student Success."
      },
      activities: {
        title: "Extra-Curricular Activities",
        desc: "Engaging Programs Designed To Discover Talents And Build Long-Term Competence."
      },
      formation: {
        title: "Academic & Moral Excellence",
        desc: "An Exceptional Balanced Formation Focused On Both Intellectual And Strong Moral Values."
      }
    },
    cta: {
      closing: "At B Bright School, Every Child Is Guided To Learn, Grow, Excel, And Shine.",
      enrollment: "Enroll Your Child Today For Quality Education And A Brighter Future!"
    },
    servicesHero: {
      titlePrefix: "A Curriculum Designed For",
      titleHighlight: "Fulfillment",
      titleSuffix: ".",
      description: "From Nursery To Primary School, We Combine Academic Excellence With Rich Extracurricular Activities To Shape The Leaders Of Tomorrow.",
      imageAlt: "Be Bright Educational Services"
    },
    contactPage: {
      sidebar: {
        contactsLabel: "Contacts",
        followLabel: "Follow Us",
        tagline: "Educational Excellence In The Heart Of Douala. Join A Community Shaping The Future Today."
      },
      form: {
        badge: "Join Us",
        headingPrefix: "A Project With",
        headingSuffix: "Be Bright?",
        servicesTitle: "Services",
        services: ["Nursery", "Primary", "Cafeteria", "Transport", "Extracurricular", "Sports"],
        budgetTitle: "Your Budget / Enrollment Type",
        budgets: ["Standard", "Premium", "Scholarship"],
        nameLabel: "Your Name",
        emailLabel: "Your Email Address",
        detailsLabel: "Project Details ( Optional )",
        detailsPlaceholder: "Tell Us About Your Needs, Your Child...",
        submitButton: "Send"
      }
    },
    whyChooseBBright: {
      hero: {
        slogan: "Where Bright Futures Begin!",
        subtitle: "Building Bright Minds For A Brilliant Future",
        introduction: "At B Bright School, Education Goes Beyond The Classroom. We Prepare Learners To Succeed Confidently In The Modern World Through Innovative, Child-Centered, And 21st Century Teaching Approaches. Our School Combines Academic Excellence, Discipline, Creativity, Technology, And Moral Values To Produce Confident, Intelligent, And Responsible Learners Ready To Face The Challenges Of Tomorrow."
      },
      title: "Why Choose B Bright School?",
      pillars: {
        techniques: {
          title: "21st Century Teaching Techniques",
          desc: "We Use Modern And Interactive Teaching Methods That Make Learning Practical, Engaging, And Meaningful.",
          points: [
            "Digitalized And Technology-Supported Learning",
            "Activity-Based And Learner-Centered Teaching",
            "Critical Thinking And Problem-Solving Activities",
            "Creativity And Innovation Projects",
            "Research And Collaborative Learning",
            "Differentiated Instruction To Meet Every Child’s Needs"
          ]
        },
        teachers: {
          title: "Highly Trained And Passionate Teachers",
          desc: "Our Teachers Are Committed To Bringing Out The Best In Every Learner Through Continuous Guidance, Motivation, And Personalized Attention."
        },
        results: {
          title: "Quality Learners, Quality Results",
          desc: "B Bright School Trains Learners Who Stand Out Wherever They Go Because They Are Trained With Excellence, Confidence, And Purpose. They Are:",
          points: [
            "Fluent And Confident Communicators",
            "Creative Thinkers And Problem Solvers",
            "Disciplined And Respectful Citizens",
            "Digitally Aware And Globally Minded",
            "Academically Sound And Morally Upright"
          ]
        },
        environment: {
          title: "Conducive Learning Environment",
          desc: "We Provide A Safe, Caring, And Stimulating Environment Where Every Child Feels Valued, Inspired, And Motivated To Learn."
        },
        holistic: {
          title: "Holistic Education",
          desc: "We Develop The Total Child Academically, Socially, Morally, Physically, And Emotionally."
        }
      },
      cta: {
        tagline: "At B Bright School, We Don’t Just Teach Children… We Prepare Future Leaders.",
        closing: "Give Your Child The Opportunity To Learn, Grow, Shine, And Succeed In A School Where Excellence Is A Tradition.",
        enrollment: "Enroll Your Child Today For Quality Education And A Brighter Future!"
      }
    },
    aboutInstitution: {
      tagline: "Academic Excellence & Vocational Mastery",
      titlePrefix: "A Transformative Journey At The ",
      titleHighlight: "Be Bright Bilingual Academy",
      vocationsTitle: "Discover Our Different Vocational And Specialty Fields",
      paragraphs: [
        "At The Be Bright Bilingual Academy, Vocational Education Equips Our Learners With Practical, Career-Ready Skills In Music, Sewing, Arts & Crafts, IT, And More. We Blend Hands-On Training With Real-World Application Through Guided Workshops And Project-Based Learning.",
        "Our Learners Explore Sound Engineering And Performance, Fashion Design, Tailoring, Creative Arts And Crafts, And Foundational IT Skills—All Taught By Experienced Practitioners In Well-Equipped Studios And Labs.",
        "Our Goal Is Simple: To Turn Creativity And Technical Interest Into Employable Talent, Giving Every Learner The Confidence And Portfolio To Pursue Apprenticeship And Entrepreneurship In Their Chosen Fields Of Interest."
      ],
      stats: {
        music: "Sound & Music",
        fashion: "Fashion & Design",
        arts: "Arts & Crafts",
        tech: "Foundational IT"
      }
    },  },
  

};

export type Dictionary = typeof dictionaries.fr;