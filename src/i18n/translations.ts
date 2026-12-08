export type Language = 'fr' | 'en';

export interface Translations {
  nav: {
    about: string;
    projects: string;
    experience: string;
    skills: string;
    certifications: string;
    ariaLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    availablePill: string;
    introName: string;
    role: string;
    callMePrompt: string;
    hoverSub: string;
    mobileTap: string;
    leftZone: string;
    centerGreet: string;
    rightZone: string;
    leftZoneMessage: string;
    rightZoneMessage: string;
    greetingMessage: string;
    specialtyBadge: string;
    specialtyTitle: string;
    specialtyDesc: string;
    specialtySchool: string;
    cvDownload: string;
    cvFile: string;
    exploreBtn: string;
    quickContact: {
      directBadge: string;
      personalLabel: string;
      emsiLabel: string;
      callLabel: string;
      networkLabel: string;
    };
  };
  about: {
    badge: string;
    title: string;
    statusBadge: string;
    studentBadge: string;
    cycle: string;
    headlineStart: string;
    headlineHighlight: string;
    headlineEnd: string;
    bio: string;
    domains: string[];
    metrics: {
      m1Val: string;
      m1Label: string;
      m1Sub: string;
      m2Val: string;
      m2Label: string;
      m2Sub: string;
      m3Val: string;
      m3Label: string;
      m3Sub: string;
    };
    opportunity: {
      available: string;
      objectiveLabel: string;
      title: string;
      subtitle: string;
      startDateLabel: string;
      startDateVal: string;
      formatLabel: string;
      formatVal: string;
      contactBtn: string;
      cvBtn: string;
      cvFile: string;
    };
    bento: {
      locLabel: string;
      locTitle: string;
      locCity: string;
      locCountryBadge: string;
      locCoord: string;
      locDesc: string;
      eduLabel: string;
      eduTitle: string;
      eduDegree: string;
      eduSchool: string;
      eduDesc: string;
      eduSpecialty: string;
      langLabel: string;
      langTitle: string;
      langSub: string;
      langSummary: string;
      langEnName: string;
      langFrName: string;
      langArName: string;
      enLevel: string;
      frLevel: string;
      arLevel: string;
      langFooter: string;
    };
  };
  projects: {
    badge: string;
    title: string;
    countBadge: string;
    pipelineHeader: string;
    overviewLabel: string;
    items: Array<{
      title: string;
      type: string;
      tagline: string;
      description: string;
      tags: string[];
      pipeline: Array<{
        step: string;
        name: string;
        desc: string;
        tech: string;
      }>;
    }>;
  };
  experience: {
    badge: string;
    title: string;
    countBadge: string;
    techMethodsLabel: string;
    projectScopeLabel: string;
    items: Array<{
      role: string;
      company: string;
      location: string;
      period: string;
      projectTitle: string;
      tags: string[];
      description: string[];
    }>;
  };
  skills: {
    badge: string;
    title: string;
    countBadge: string;
    technologiesCount: string;
    expertiseLabel: string;
    categories: Array<{
      title: string;
      items: string[];
    }>;
  };
  certifications: {
    badge: string;
    title: string;
    countBadge: string;
    verifyLink: string;
    verifiedBadge: string;
    items: Array<{
      title: string;
      issuer: string;
      year: string;
      badge: string;
      url?: string;
    }>;
  };
  footer: {
    roleDesc: string;
    pfeBadge: string;
    contactBtn: string;
    copyright: string;
    schoolTag: string;
  };
  contact: {
    title: string;
    universityEmailLabel: string;
    personalEmailLabel: string;
    phoneLabel: string;
    linkedinLabel: string;
    personalBadge: string;
    locationBadge: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  fr: {
    nav: {
      about: "À Propos",
      projects: "Projets",
      experience: "Expérience",
      skills: "Compétences",
      certifications: "Certifications",
      ariaLabel: "Navigation principale",
      openMenu: "Ouvrir le menu",
      closeMenu: "Fermer le menu",
    },
    hero: {
      availablePill: "PFE 2027 • DISPONIBLE",
      introName: "Je suis Yasmine Isakrouhen",
      role: "Élève Ingénieure Big Data & IA",
      callMePrompt: "Explorez l'écran avec votre curseur",
      hoverSub: "Survolez gauche, droite ou centre",
      mobileTap: "Touchez le personnage pour interagir !",
      leftZone: "← Zone Gauche",
      centerGreet: "• Accueil •",
      rightZone: "Zone Droite →",
      leftZoneMessage: "Y a-t-il quelqu'un à gauche ?",
      rightZoneMessage: "Y a-t-il quelqu'un à droite ?",
      greetingMessage: "Enchantée ! Bienvenue sur mon portfolio 👋",
      specialtyBadge: "Spécialité",
      specialtyTitle: "Data Engineering & IA",
      specialtyDesc: "Pipelines de données distribués, Computer Vision & architectures LLM/RAG scalables.",
      specialtySchool: "EMSI Tanger • 2025 - 2027",
      cvDownload: "CV",
      cvFile: "Yasmine_isakrouhen_resume.pdf",
      exploreBtn: "DÉCOUVRIR LE PORTFOLIO",
      quickContact: {
        directBadge: "Direct",
        personalLabel: "Perso",
        emsiLabel: "EMSI",
        callLabel: "Appel",
        networkLabel: "Réseau",
      },
    },
    about: {
      badge: "Profil & Parcours",
      title: "À Propos",
      statusBadge: "En quête d'un défi PFE 2027",
      studentBadge: "Élève Ingénieure 5ème Année",
      cycle: "Cycle d'Ingénieur 2025 - 2027",
      headlineStart: "Donner vie à des systèmes",
      headlineHighlight: "intelligents & scalables",
      headlineEnd: "orientés impact.",
      bio: "Future ingénieure en Big Data & Intelligence Artificielle à l'EMSI Tanger, spécialisée en Computer Vision et ingénierie des données scalables. Passionnée par la conception de systèmes autonomes, de pipelines de traitement massif et de modèles d'IA générative, je recherche un stage PFE de 6 mois pour relever des défis techniques complexes et créer une valeur tangible.",
      domains: [
        "Computer Vision & YOLOv8",
        "Pipelines ETL & Streaming (Spark, Kafka)",
        "Architectures LLM & RAG",
        "Deep Learning & MLOps",
        "Microservices & Cloud",
      ],
      metrics: {
        m1Val: "5ème",
        m1Label: "Année d'Ingénierie",
        m1Sub: "EMSI Tanger",
        m2Val: "6 Mois",
        m2Label: "Disponibilité PFE",
        m2Sub: "Dès Février 2027",
        m3Val: "3+",
        m3Label: "Expériences Terrain",
        m3Sub: "IA & Analyse Data",
      },
      opportunity: {
        available: "Disponible",
        objectiveLabel: "OBJECTIF CARRIÈRE",
        title: "Ouverte aux opportunités",
        subtitle: "Stage PFE de 6 mois • Projets IA & Big Data",
        startDateLabel: "Date de début",
        startDateVal: "À partir du 1er Février 2027",
        formatLabel: "Format de stage",
        formatVal: "Stage de Fin d'Études (6 mois) • Présentiel ou Hybride",
        contactBtn: "Me Contacter",
        cvBtn: "CV (PDF)",
        cvFile: "Yasmine_isakrouhen_resume.pdf",
      },
      bento: {
        locLabel: "LOCALISATION",
        locTitle: "Basée à",
        locCity: "Tanger, Maroc",
        locCountryBadge: "Maroc • Tanger",
        locCoord: "35.7595° N, 5.8340° W • Hybride & Sur Site",
        locDesc: "Bassin technologique dynamique au carrefour de l'Europe et de l'Afrique. Ouverte aux opportunités à Tanger, Casablanca, Rabat ou à l'international.",
        eduLabel: "CURSUS UNIVERSITAIRE",
        eduTitle: "Formation",
        eduDegree: "Cycle d'Ingénieur",
        eduSchool: "École Marocaine des Sciences de l'Ingénieur (EMSI Tanger)",
        eduDesc: "Informatique & Réseaux, filière d'excellence en IA & Big Data. Licence préalable en Informatique-Mathématiques (Faculté des Sciences).",
        eduSpecialty: "Spécialité IA, Computer Vision & Big Data",
        langLabel: "AISANCE LINGUISTIQUE",
        langTitle: "Langues",
        langSub: "Trilingue",
        langSummary: "Anglais, Français, Arabe",
        langEnName: "Anglais",
        langFrName: "Français",
        langArName: "Arabe",
        enLevel: "Courant (C1)",
        frLevel: "Bilingue",
        arLevel: "Langue maternelle",
        langFooter: "Communication fluide en contexte multiculturel",
      },
    },
    projects: {
      badge: "ARCHITECTURE & INGÉNIERIE LOGICIELLE",
      title: "Projets & Réalisations",
      countBadge: "5 SYSTÈMES & ARCHITECTURES",
      pipelineHeader: "PIPELINE DE FONCTIONNEMENT & ARCHITECTURE :",
      overviewLabel: "PRÉSENTATION DU PROJET",
      items: [
        {
          title: "AuraMarket",
          type: "Projet de Fin d'Année • 2026",
          tagline: "Plateforme distribuée multi-agents & négociation intelligente",
          description:
            "Conception et développement d'une plateforme de marché autonome pilotée par l'IA cognitive et un moteur de négociation multi-agents (JADE), orchestrée via des pipelines de données massives et une architecture microservices scalable.",
          tags: [
            "JADE Framework",
            "Apache Kafka",
            "Apache Airflow",
            "Airbyte",
            "Microservices",
            "Docker",
          ],
          pipeline: [
            {
              step: "01",
              name: "Ingestion & ETL",
              desc: "Ingestion et synchronisation automatisée des flux de données hétérogènes multi-sources.",
              tech: "Airbyte & Airflow",
            },
            {
              step: "02",
              name: "Négociation Multi-Agents",
              desc: "Agents autonomes (acheteurs, vendeurs) négociant selon des enchères dynamiques.",
              tech: "JADE Framework",
            },
            {
              step: "03",
              name: "Streaming Événementiel",
              desc: "Communication inter-agents asynchrone et diffusion en temps réel des transactions.",
              tech: "Apache Kafka",
            },
            {
              step: "04",
              name: "Services & Monitoring",
              desc: "Exposition d'APIs modulaires conteneurisées et cockpit de suivi analytique des marchés.",
              tech: "Microservices & Docker",
            },
          ],
        },
        {
          title: "RoadVision AI",
          type: "Projet Vision par Ordinateur • 2026",
          tagline: "Détection, classification & cartographie des dégradations routières",
          description:
            "Conception d'un système de vision par ordinateur comparant YOLO (YOLOv8, YOLO11m) et RT-DETR sur le benchmark RDD2022 et un corpus mixte enrichi pour détecter fissures et nids-de-poule (D00, D10, D20, D40), avec moteur d'inférence modulaire et application Streamlit intégrant un indice de diagnostic PCI.",
          tags: [
            "YOLO11m",
            "RT-DETR",
            "PyTorch",
            "Ultralytics",
            "SAHI / TTA",
            "Streamlit",
          ],
          pipeline: [
            {
              step: "01",
              name: "Audit & Corpus Mixte",
              desc: "Audit de 4 805 images RDD2022 et intégration du corpus Potholes (D40) avec split stratifié 70/15/15.",
              tech: "RDD2022 & Kaggle",
            },
            {
              step: "02",
              name: "Duel Architectural",
              desc: "Entraînement et comparaison rigoureuse de YOLOv8m, RT-DETR-L et du modèle unifié YOLO11m.",
              tech: "YOLO11m & RT-DETR",
            },
            {
              step: "03",
              name: "Inférence Adaptative",
              desc: "Moteur d'inférence autonome (src/inference) avec seuils calibrés D40, TTA/SAHI et sortie JSON.",
              tech: "PyTorch & SAHI",
            },
            {
              step: "04",
              name: "Diagnostic & Démo",
              desc: "Interface Streamlit en 3 onglets : détection en direct, calcul d'indice PCI (0–100) et analyse.",
              tech: "Streamlit",
            },
          ],
        },
        {
          title: "ReqMind AI",
          type: "Projet TALN / NLP • 2026",
          tagline: "Analyseur intelligent de spécifications logicielles (SRS) par TALN",
          description:
            "Développement d'un système local d'aide à la décision TALN pour auditer les cahiers des charges logiciels : segmentation préservant les offsets, classification FR/NFR, détection d'ambiguïtés, recherche de doublons sémantiques, suivi MLflow et revue humaine interactive.",
          tags: [
            "Python",
            "NLP / Transformers",
            "Scikit-learn",
            "Pydantic v2",
            "MLflow",
            "Streamlit",
          ],
          pipeline: [
            {
              step: "01",
              name: "Ingestion & Segmentation",
              desc: "Extraction depuis texte, .txt ou .md avec normalisation conservatrice et préservation exacte des offsets.",
              tech: "Pydantic v2",
            },
            {
              step: "02",
              name: "Classification FR / NFR",
              desc: "Séparation Fonctionnel vs Non-Fonctionnel via modèles classiques, embeddings et suivi MLflow.",
              tech: "Scikit-learn & MLflow",
            },
            {
              step: "03",
              name: "Ambiguïtés & Doublons",
              desc: "Surlignage des termes vagues, classement des doublons par similarité cosinus et alertes de contradiction.",
              tech: "Transformers & Cosine",
            },
            {
              step: "04",
              name: "Revue Humaine & Export",
              desc: "Cockpit Streamlit avec validation humaine non destructive et export traçable en JSON et CSV.",
              tech: "Streamlit & JSON/CSV",
            },
          ],
        },
        {
          title: "Assistant Documentaire Intelligent",
          type: "Projet Académique",
          tagline: "Système de Question-Réponse Augmenté par Récupération (RAG)",
          description:
            "Conception d'un système RAG exploitant des LLM open-source pour l'interrogation sémantique de bases documentaires d'entreprise, articulé autour de pipelines de vectorisation et de recherche textuelle avancées.",
          tags: [
            "Architecture RAG",
            "LLM Open-Source",
            "LangChain",
            "ChromaDB",
            "Hugging Face",
            "Embeddings",
          ],
          pipeline: [
            {
              step: "01",
              name: "Ingestion & Chunking",
              desc: "Extraction textuelle multi-formats (PDF, Word, MD) et découpage sémantique contextuel.",
              tech: "Document Loaders",
            },
            {
              step: "02",
              name: "Vectorisation Sémantique",
              desc: "Génération d'embeddings denses et indexation vectorielle haute performance.",
              tech: "Hugging Face & ChromaDB",
            },
            {
              step: "03",
              name: "Recherche & Récupération",
              desc: "Recherche par similarité cosinus avec re-ranking contextuel des passages pertinents.",
              tech: "LangChain Retriever",
            },
            {
              step: "04",
              name: "Génération Augmentée",
              desc: "Synthèse de réponses précises sourcées sans hallucination par LLM avec citations.",
              tech: "LLM Open-Source",
            },
          ],
        },
        {
          title: "WokWise",
          type: "Projet de Fin d'Études • 2025",
          tagline: "Plateforme web de recrutement & tri automatisé des candidatures",
          description:
            "Conception et développement d'une plateforme web complète de gestion des candidatures intégrant un module d'intelligence artificielle pour le tri automatisé des CV et des filtres de sélection avancés pour optimiser le recrutement RH.",
          tags: [
            "Web Full-Stack",
            "Traitement NLP",
            "Matching Sémantique",
            "Filtres Avancés",
            "React",
            "Django",
          ],
          pipeline: [
            {
              step: "01",
              name: "Dépôt & Parsing CV",
              desc: "Téléversement et extraction textuelle automatisée des entités de profils (PDF / DOCX).",
              tech: "Parser Automatisé",
            },
            {
              step: "02",
              name: "Traitement Sémantique",
              desc: "Analyse NLP des compétences et adéquation linguistique face aux fiches de poste.",
              tech: "NLP & Tokenisation",
            },
            {
              step: "03",
              name: "Scoring & Tri Automatisé",
              desc: "Calcul d'un indice de pertinence pondéré et hiérarchisation automatique des profils cibles.",
              tech: "Algorithme de Matching",
            },
            {
              step: "04",
              name: "Cockpit Décisionnel RH",
              desc: "Filtrage multicritères, suivi dynamique du vivier de candidats et gestion des entretiens.",
              tech: "Dashboard Décisionnel",
            },
          ],
        },
      ],
    },
    experience: {
      badge: "IMMERSION PROFESSIONNELLE",
      title: "Expériences Professionnelles",
      countBadge: "3 Stages en Entreprise",
      techMethodsLabel: "Technologies & Méthodes :",
      projectScopeLabel: "Projet & Périmètre :",
      items: [
        {
          role: "Stage en Intelligence Artificielle & Computer Vision",
          company: "SIANA",
          location: "Tanger, Maroc",
          period: "07/2026 - 08/2026",
          projectTitle: "Inspection ferroviaire automatisée",
          tags: ["YOLOv8", "PaddleOCR", "Python", "Computer Vision"],
          description: [
            "Développement et optimisation de modèles YOLOv8 pour la détection automatisée d'anomalies ferroviaires.",
            "Mise en place de pipelines de traitement d'images et extraction de texte technique avec PaddleOCR.",
          ],
        },
        {
          role: "Stage Data Analyst",
          company: "TE Connectivity",
          location: "Tanger, Maroc",
          period: "08/2025",
          projectTitle: "Suivi des KPI de production & modélisation",
          tags: ["SQL Avancé", "Power BI", "DAX", "KPI Industriels"],
          description: [
            "Extraction et analyse de données opérationnelles via des requêtes SQL avancées sur les bases de production.",
            "Création de tableaux de bord Power BI interactifs pour le suivi en temps réel des KPI industriels (TRS, cadence, rebuts).",
          ],
        },
        {
          role: "Stage Data Analyst",
          company: "Trigo SAS",
          location: "Tanger, Maroc",
          period: "08/2024",
          projectTitle: "Tableaux de bord opérationnels & contrôle qualité",
          tags: ["Power BI", "Nettoyage de Données", "Contrôle Qualité"],
          description: [
            "Nettoyage, audit et structuration des flux de données opérationnelles de contrôle qualité.",
            "Conception de dashboards Power BI pour le suivi des indicateurs de conformité et l'optimisation des opérations.",
          ],
        },
      ],
    },
    skills: {
      badge: "TECHNOLOGIES & ÉCOSYSTÈME TECHNIQUE",
      title: "Matrice de Compétences",
      countBadge: "5 Domaines d'Expertise",
      technologiesCount: "technologies",
      expertiseLabel: "Expertise",
      categories: [
        {
          title: "Ingénierie IA & Computer Vision",
          items: [
            "YOLOv8",
            "PaddleOCR",
            "LLM & RAG",
            "LangChain",
            "Hugging Face",
            "Deep Learning",
            "TensorFlow",
            "PyTorch",
            "Scikit-learn",
          ],
        },
        {
          title: "Big Data & Streaming",
          items: [
            "Apache Spark",
            "Apache Kafka",
            "ChromaDB",
            "Apache Airflow",
            "Airbyte",
            "Vectorisation",
            "Pipelines ETL",
          ],
        },
        {
          title: "Data, BI & Bases de Données",
          items: [
            "Power BI",
            "Tableau",
            "PostgreSQL",
            "MySQL",
            "MongoDB",
            "Redis",
            "Snowflake",
            "SQL Server",
            "Excel Avancé",
          ],
        },
        {
          title: "Développement Full-Stack & Logiciel",
          items: [
            "Python",
            "Java",
            "Spring Boot",
            "React",
            "Django",
            ".NET",
            "C",
            "PHP",
            "JavaScript",
            "HTML / CSS",
          ],
        },
        {
          title: "DevOps & Virtualisation",
          items: [
            "Docker",
            "Git",
            "Linux",
            "Proxmox VE",
            "Conteneurisation",
            "Microservices",
          ],
        },
      ],
    },
    certifications: {
      badge: "ACCRÉDITATIONS & VALIDATIONS INTERNATIONALES",
      title: "Certifications & Accréditations",
      countBadge: "5 CERTIFICATIONS OBTENUES",
      verifyLink: "Vérifier le certificat",
      verifiedBadge: "Certification Validée",
      items: [
        {
          title: "Agile Project Management",
          issuer: "Google",
          year: "2026",
          badge: "Industriel",
          url: "https://coursera.org/share/de9c8a7fdd1f0fe61e7649b2c6088b38",
        },
        {
          title: "Introduction to Big Data",
          issuer: "UC San Diego",
          year: "2026",
          badge: "Académique",
          url: "https://coursera.org/share/74e606272a8b2a02e362b81a962a49ad",
        },
        {
          title: "Machine Learning with Python",
          issuer: "IBM",
          year: "2026",
          badge: "Spécialisation",
          url: "https://coursera.org/share/ea5cc945df9fab563eb9bc9de3089eb9",
        },
        {
          title: "Oracle Database 19c: Administration Workshop",
          issuer: "Oracle",
          year: "2025",
          badge: "Base de Données",
        },
        {
          title: "Maîtrise de la Langue Anglaise",
          issuer: "American Language Center",
          year: "2024",
          badge: "C1 Avancé",
        },
      ],
    },
    footer: {
      roleDesc: "Tanger, Maroc • Élève Ingénieure Big Data & IA",
      pfeBadge: "PFE 2027 Disponible",
      contactBtn: "Me Contacter",
      copyright: "© 2026 Yasmine Isakrouhen • Tous droits réservés",
      schoolTag: "EMSI Tanger • Big Data & IA 2025-2027",
    },
    contact: {
      title: "Contact & Coordonnées",
      universityEmailLabel: "Email Universitaire",
      personalEmailLabel: "Email Personnel",
      phoneLabel: "Numéro Téléphone",
      linkedinLabel: "Profil LinkedIn",
      personalBadge: "Personnel",
      locationBadge: "Maroc",
    },
  },
  en: {
    nav: {
      about: "About Me",
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      certifications: "Certifications",
      ariaLabel: "Main navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      availablePill: "PFE 2027 • AVAILABLE",
      introName: "I'm Yasmine Isakrouhen",
      role: "Big Data & AI Engineering Student",
      callMePrompt: "Explore the screen with your cursor",
      hoverSub: "Hover left, right, or center",
      mobileTap: "Tap the character to interact !",
      leftZone: "← Left Zone",
      centerGreet: "• Center Greet •",
      rightZone: "Right Zone →",
      leftZoneMessage: "Anyone here on the left?",
      rightZoneMessage: "Anyone here on the right?",
      greetingMessage: "Pleased to meet you! Welcome to my portfolio 👋",
      specialtyBadge: "Specialization",
      specialtyTitle: "Data Engineering & AI",
      specialtyDesc: "Distributed data pipelines, Computer Vision & scalable LLM/RAG architectures.",
      specialtySchool: "EMSI Tangier • 2025 - 2027",
      cvDownload: "Resume",
      cvFile: "Yasmine_isakrouhen_resume.pdf",
      exploreBtn: "CHECK OUT THE PORTFOLIO",
      quickContact: {
        directBadge: "Direct",
        personalLabel: "Personal",
        emsiLabel: "EMSI",
        callLabel: "Call",
        networkLabel: "Network",
      },
    },
    about: {
      badge: "PROFILE & BACKGROUND",
      title: "About Me",
      statusBadge: "Seeking a 2027 PFE Challenge",
      studentBadge: "5th Year Engineering Student",
      cycle: "Engineering Cycle 2025 - 2027",
      headlineStart: "Bringing",
      headlineHighlight: "intelligent & scalable",
      headlineEnd: "impact-driven systems to life.",
      bio: "Future engineer in Big Data & Artificial Intelligence at EMSI Tangier, specialized in Computer Vision and scalable data engineering. Passionate about designing autonomous systems, mass data processing pipelines, and generative AI models, I am seeking a 6-month graduation internship (PFE) to tackle complex technical challenges and create tangible value.",
      domains: [
        "Computer Vision & YOLOv8",
        "ETL & Streaming Pipelines (Spark, Kafka)",
        "LLM & RAG Architectures",
        "Deep Learning & MLOps",
        "Microservices & Cloud",
      ],
      metrics: {
        m1Val: "5th",
        m1Label: "Engineering Year",
        m1Sub: "EMSI Tangier",
        m2Val: "6 Months",
        m2Label: "PFE Availability",
        m2Sub: "From February 2027",
        m3Val: "3+",
        m3Label: "Field Experiences",
        m3Sub: "AI & Data Analytics",
      },
      opportunity: {
        available: "Available",
        objectiveLabel: "CAREER OBJECTIVE",
        title: "Open to Opportunities",
        subtitle: "6-Month PFE Internship • AI & Big Data Projects",
        startDateLabel: "Start Date",
        startDateVal: "Starting February 1st, 2027",
        formatLabel: "Internship Format",
        formatVal: "Graduation Internship (6 months) • On-site or Hybrid",
        contactBtn: "Contact Me",
        cvBtn: "Resume (PDF)",
        cvFile: "Yasmine_isakrouhen_resume.pdf",
      },
      bento: {
        locLabel: "LOCATION",
        locTitle: "Based in",
        locCity: "Tangier, Morocco",
        locCountryBadge: "Morocco • Tangier",
        locCoord: "35.7595° N, 5.8340° W • Hybrid & On-site",
        locDesc: "Dynamic technology hub at the crossroads of Europe and Africa. Open to opportunities in Tangier, Casablanca, Rabat, or worldwide.",
        eduLabel: "ACADEMIC BACKGROUND",
        eduTitle: "Studying",
        eduDegree: "Engineering Program",
        eduSchool: "Moroccan School of Engineering Sciences (EMSI Tangier)",
        eduDesc: "Computer Science & Networks, major in AI & Big Data. Prior Bachelor's Degree in Mathematics & Computer Science (Faculty of Sciences).",
        eduSpecialty: "Specialization: AI, Computer Vision & Big Data",
        langLabel: "LANGUAGE PROFICIENCY",
        langTitle: "Languages",
        langSub: "Trilingual",
        langSummary: "English, French, Arabic",
        langEnName: "English",
        langFrName: "French",
        langArName: "Arabic",
        enLevel: "Fluent (C1)",
        frLevel: "Bilingual",
        arLevel: "Native Language",
        langFooter: "Fluent communication in multicultural environments",
      },
    },
    projects: {
      badge: "ARCHITECTURE & SOFTWARE ENGINEERING",
      title: "Projects & Achievements",
      countBadge: "5 SYSTEMS & ARCHITECTURES",
      pipelineHeader: "OPERATIONAL PIPELINE & ARCHITECTURE:",
      overviewLabel: "PROJECT OVERVIEW",
      items: [
        {
          title: "AuraMarket",
          type: "Capstone Project • 2026",
          tagline: "Distributed Multi-Agent Platform & Intelligent Negotiation",
          description:
            "Design and development of an autonomous marketplace platform driven by cognitive AI and a multi-agent negotiation engine (JADE), orchestrated via mass data pipelines and a scalable microservices architecture.",
          tags: [
            "JADE Framework",
            "Apache Kafka",
            "Apache Airflow",
            "Airbyte",
            "Microservices",
            "Docker",
          ],
          pipeline: [
            {
              step: "01",
              name: "Ingestion & ETL",
              desc: "Automated ingestion and synchronization of multi-source heterogeneous data streams.",
              tech: "Airbyte & Airflow",
            },
            {
              step: "02",
              name: "Multi-Agent Negotiation",
              desc: "Autonomous agents (buyers, sellers) negotiating through dynamic auctions.",
              tech: "JADE Framework",
            },
            {
              step: "03",
              name: "Event Streaming",
              desc: "Asynchronous inter-agent communication and real-time transaction streaming.",
              tech: "Apache Kafka",
            },
            {
              step: "04",
              name: "Services & Monitoring",
              desc: "Exposition of modular containerized APIs and market analytic tracking dashboard.",
              tech: "Microservices & Docker",
            },
          ],
        },
        {
          title: "RoadVision AI",
          type: "Computer Vision Project • 2026",
          tagline: "Intelligent Road Damage Detection, Classification & Mapping",
          description:
            "Design of a computer vision system benchmarking YOLO (YOLOv8, YOLO11m) and RT-DETR on RDD2022 and an enriched mixed corpus to detect road cracks and potholes (D00, D10, D20, D40), featuring a modular inference engine and a Streamlit app with civil-engineering PCI scoring.",
          tags: [
            "YOLO11m",
            "RT-DETR",
            "PyTorch",
            "Ultralytics",
            "SAHI / TTA",
            "Streamlit",
          ],
          pipeline: [
            {
              step: "01",
              name: "Audit & Mixed Corpus",
              desc: "Audit of 4,805 RDD2022 images and integration of the Kaggle Potholes corpus (D40) with a 70/15/15 stratified split.",
              tech: "RDD2022 & Kaggle",
            },
            {
              step: "02",
              name: "Architecture Benchmark",
              desc: "Rigorous training and comparison of YOLOv8m, RT-DETR-L, and the unified YOLO11m model.",
              tech: "YOLO11m & RT-DETR",
            },
            {
              step: "03",
              name: "Adaptive Inference",
              desc: "Standalone inference engine (src/inference) with calibrated D40 thresholds, TTA/SAHI, and JSON output.",
              tech: "PyTorch & SAHI",
            },
            {
              step: "04",
              name: "PCI Diagnostic & Demo",
              desc: "3-tab Streamlit interface: live damage detection, civil-engineering PCI index (0–100), and analytics.",
              tech: "Streamlit",
            },
          ],
        },
        {
          title: "ReqMind AI",
          type: "NLP Academic Project • 2026",
          tagline: "Intelligent Software Requirements (SRS) Analyzer using NLP",
          description:
            "Development of a local NLP decision-support system to audit software requirement specifications (SRS): offset-preserving segmentation, FR/NFR classification, ambiguity highlighting, semantic duplicate ranking, MLflow experiment tracking, and human-in-the-loop review.",
          tags: [
            "Python",
            "NLP / Transformers",
            "Scikit-learn",
            "Pydantic v2",
            "MLflow",
            "Streamlit",
          ],
          pipeline: [
            {
              step: "01",
              name: "Ingestion & Segmentation",
              desc: "Document ingestion (.txt/.md) with conservative normalization and exact character-offset preservation.",
              tech: "Pydantic v2",
            },
            {
              step: "02",
              name: "FR / NFR Classification",
              desc: "Functional vs. Non-Functional classification using classical baselines, embeddings, and MLflow tracking.",
              tech: "Scikit-learn & MLflow",
            },
            {
              step: "03",
              name: "Ambiguity & Duplicates",
              desc: "Vague-word span highlighting, cosine-similarity duplicate ranking, and contradiction warnings.",
              tech: "Transformers & Cosine",
            },
            {
              step: "04",
              name: "Human Review & Export",
              desc: "Streamlit review interface with non-destructive human overrides and traceable JSON/CSV export.",
              tech: "Streamlit & JSON/CSV",
            },
          ],
        },
        {
          title: "Intelligent Document Assistant",
          type: "Academic Project",
          tagline: "Retrieval-Augmented Generation (RAG) Question-Answering System",
          description:
            "Design of a RAG system leveraging open-source LLMs for semantic querying of enterprise document repositories, built around advanced vectorization and text search pipelines.",
          tags: [
            "RAG Architecture",
            "Open-Source LLMs",
            "LangChain",
            "ChromaDB",
            "Hugging Face",
            "Embeddings",
          ],
          pipeline: [
            {
              step: "01",
              name: "Ingestion & Chunking",
              desc: "Multi-format text extraction (PDF, Word, MD) and contextual semantic chunking.",
              tech: "Document Loaders",
            },
            {
              step: "02",
              name: "Semantic Vectorization",
              desc: "Dense embedding generation and high-performance vector indexing.",
              tech: "Hugging Face & ChromaDB",
            },
            {
              step: "03",
              name: "Search & Retrieval",
              desc: "Cosine similarity search with contextual re-ranking of relevant passages.",
              tech: "LangChain Retriever",
            },
            {
              step: "04",
              name: "Augmented Generation",
              desc: "Accurate, grounded response synthesis with zero-hallucination source citations.",
              tech: "Open-Source LLMs",
            },
          ],
        },
        {
          title: "WokWise",
          type: "Graduation Capstone • 2025",
          tagline: "Recruitment Web Platform & Automated Candidate Screening",
          description:
            "Design and development of a full-fledged web application for recruitment management featuring an AI module for automated resume parsing and intelligent semantic filtering to optimize HR talent acquisition.",
          tags: [
            "Full-Stack Web",
            "NLP Processing",
            "Semantic Matching",
            "Advanced Filters",
            "React",
            "Django",
          ],
          pipeline: [
            {
              step: "01",
              name: "Resume Submission & Parsing",
              desc: "Automated upload and multi-format text extraction of applicant profile entities (PDF / DOCX).",
              tech: "Automated Parser",
            },
            {
              step: "02",
              name: "Semantic Processing",
              desc: "NLP analysis of technical skill proficiencies and role requirement matching.",
              tech: "NLP & Tokenization",
            },
            {
              step: "03",
              name: "Scoring & Auto-Sorting",
              desc: "Weighted relevancy index calculation and automated ranking of candidate profiles.",
              tech: "Matching Algorithm",
            },
            {
              step: "04",
              name: "HR Decision Cockpit",
              desc: "Multi-criteria candidate filtering, dynamic talent pipeline tracking, and interview management.",
              tech: "Decision Dashboard",
            },
          ],
        },
      ],
    },
    experience: {
      badge: "PROFESSIONAL IMMERSION",
      title: "Professional Experience",
      countBadge: "3 Company Internships",
      techMethodsLabel: "Technologies & Methods:",
      projectScopeLabel: "Project & Scope:",
      items: [
        {
          role: "AI & Computer Vision Internship",
          company: "SIANA",
          location: "Tangier, Morocco",
          period: "07/2026 - 08/2026",
          projectTitle: "Automated Railway Inspection",
          tags: ["YOLOv8", "PaddleOCR", "Python", "Computer Vision"],
          description: [
            "Development and optimization of YOLOv8 models for automated railway anomaly detection.",
            "Implementation of image processing pipelines and technical text extraction with PaddleOCR.",
          ],
        },
        {
          role: "Data Analyst Internship",
          company: "TE Connectivity",
          location: "Tangier, Morocco",
          period: "08/2025",
          projectTitle: "Production KPI Monitoring & Modeling",
          tags: ["Advanced SQL", "Power BI", "DAX", "Industrial KPIs"],
          description: [
            "Extraction and analysis of operational data through advanced SQL queries on production databases.",
            "Development of interactive Power BI dashboards for real-time industrial KPI monitoring (OEE, output rates, scrap).",
          ],
        },
        {
          role: "Data Analyst Internship",
          company: "Trigo SAS",
          location: "Tangier, Morocco",
          period: "08/2024",
          projectTitle: "Operational Dashboards & Quality Control",
          tags: ["Power BI", "Data Cleaning", "Quality Control"],
          description: [
            "Data cleansing, auditing, and structuring of quality-control operational data streams.",
            "Design of Power BI dashboards for compliance metric tracking and operational process optimization.",
          ],
        },
      ],
    },
    skills: {
      badge: "TECHNOLOGIES & TECHNICAL ECOSYSTEM",
      title: "Skills Matrix",
      countBadge: "5 Domains of Expertise",
      technologiesCount: "technologies",
      expertiseLabel: "Expertise",
      categories: [
        {
          title: "AI Engineering & Computer Vision",
          items: [
            "YOLOv8",
            "PaddleOCR",
            "LLM & RAG",
            "LangChain",
            "Hugging Face",
            "Deep Learning",
            "TensorFlow",
            "PyTorch",
            "Scikit-learn",
          ],
        },
        {
          title: "Big Data & Streaming",
          items: [
            "Apache Spark",
            "Apache Kafka",
            "ChromaDB",
            "Apache Airflow",
            "Airbyte",
            "Vectorization",
            "ETL Pipelines",
          ],
        },
        {
          title: "Data, BI & Databases",
          items: [
            "Power BI",
            "Tableau",
            "PostgreSQL",
            "MySQL",
            "MongoDB",
            "Redis",
            "Snowflake",
            "SQL Server",
            "Advanced Excel",
          ],
        },
        {
          title: "Full-Stack & Software Development",
          items: [
            "Python",
            "Java",
            "Spring Boot",
            "React",
            "Django",
            ".NET",
            "C",
            "PHP",
            "JavaScript",
            "HTML / CSS",
          ],
        },
        {
          title: "DevOps & Virtualization",
          items: [
            "Docker",
            "Git",
            "Linux",
            "Proxmox VE",
            "Containerization",
            "Microservices",
          ],
        },
      ],
    },
    certifications: {
      badge: "INTERNATIONAL ACCREDITATIONS & VALIDATIONS",
      title: "Certifications & Accreditations",
      countBadge: "5 CERTIFICATIONS EARNED",
      verifyLink: "Verify certificate",
      verifiedBadge: "Certified & Verified",
      items: [
        {
          title: "Agile Project Management",
          issuer: "Google",
          year: "2026",
          badge: "Industry",
          url: "https://coursera.org/share/de9c8a7fdd1f0fe61e7649b2c6088b38",
        },
        {
          title: "Introduction to Big Data",
          issuer: "UC San Diego",
          year: "2026",
          badge: "Academic",
          url: "https://coursera.org/share/74e606272a8b2a02e362b81a962a49ad",
        },
        {
          title: "Machine Learning with Python",
          issuer: "IBM",
          year: "2026",
          badge: "Specialization",
          url: "https://coursera.org/share/ea5cc945df9fab563eb9bc9de3089eb9",
        },
        {
          title: "Oracle Database 19c: Administration Workshop",
          issuer: "Oracle",
          year: "2025",
          badge: "Database",
        },
        {
          title: "English Language Proficiency",
          issuer: "American Language Center",
          year: "2024",
          badge: "C1 Advanced",
        },
      ],
    },
    footer: {
      roleDesc: "Tangier, Morocco • Big Data & AI Engineering Student",
      pfeBadge: "PFE 2027 Available",
      contactBtn: "Contact Me",
      copyright: "© 2026 Yasmine Isakrouhen • All rights reserved",
      schoolTag: "EMSI Tangier • Big Data & AI 2025-2027",
    },
    contact: {
      title: "Contact & Information",
      universityEmailLabel: "University Email",
      personalEmailLabel: "Personal Email",
      phoneLabel: "Phone",
      linkedinLabel: "LinkedIn Profile",
      personalBadge: "Personal",
      locationBadge: "Morocco",
    },
  },
};
