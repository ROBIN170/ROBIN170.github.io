export const portfolioData = {
  personal: {
    firstName: "Robinson Bradley",
    lastName: "Ngeukeu Mekenguim",
    fullName: "Robinson Bradley Ngeukeu Mekenguim",
    initials: "RN",
    avatarUrl: process.env.PUBLIC_URL + "/profil_compressed.jpg",
    role: "Machine Learning Engineer",
    tagline:
      "Machine Learning Engineer & AI Researcher building reliable models for healthcare, speech processing, and full-stack intelligent systems.",
    email: "ngeukeurobinson@gmail.com",
    phone: "+33 0X 64 6X 86 X1",
    address: "Aubière, France",
    resumeUrl: process.env.PUBLIC_URL + "/resume.pdf",
    socials: {
      github: "https://github.com/ROBIN170",
      gitlab: "https://gitlab.com/ROBIN1701",
      linkedin: "https://linkedin.com/in/robinson-ngeukeu-304850250",
      email: "mailto:ngeukeurobinson@gmail.com"
    }
  },
  about: {
    summary:
      "Machine Learning Engineer and Web Developer with experience designing robust models to solve real-world problems (data scraping, image annotation, email encryption). Contributed to a patient fall prevention model. Passionate about technological impact, combining machine learning, data annotation, and system integration to deliver reliable and reproducible solutions.",
    languages: [
      { name: "French", level: "Native / Bilingual", proficiency: 100 },
      { name: "English", level: "Fluent / Professional", proficiency: 85 }
    ],
    expertise: [
      {
        title: "Machine Learning & Deep Learning",
        icon: "fa-solid fa-brain",
        accent: "#2c98f0",
        description:
          "Designing temporal forecasting models, Graph Neural Networks (GNNs), speech recognition & diarization pipelines, and computer vision models."
      },
      {
        title: "Data Science & Analytics",
        icon: "fa-solid fa-chart-line",
        accent: "#ec5453",
        description:
          "Epidemiological modeling, anomaly diagnosis across complex ETL workflows, relational database modeling, and stakeholder dashboards."
      },
      {
        title: "Full-Stack Web & Systems",
        icon: "fa-solid fa-code",
        accent: "#f9bf3f",
        description:
          "Building hybrid APIs and web applications with NestJS, FastAPI, Next.js, Django, Flask, and Drupal alongside secure system integrations."
      }
    ]
  },
  experience: [
    {
      role: "Machine Learning Engineer",
      company: "World Voice",
      period: "May 2026 – August 2026",
      location: "Yaoundé, Cameroon",
      color: "#2c98f0",
      bullets: [
        "Developed temporal machine learning models for detecting and monitoring critical human and animal diseases, including PPR, malaria, yellow fever, and measles.",
        "Analyzed epidemiological trends and geographic distributions at national, regional, and departmental levels.",
        "Designed data visualizations and analytical dashboards to communicate model outputs and disease dynamics to stakeholders.",
        "Transformed complex health datasets into actionable insights to support disease surveillance and prevention efforts."
      ]
    },
    {
      role: "Data Analyst",
      company: "Africa Systems",
      period: "August 2024 – February 2025",
      location: "Douala, Cameroon",
      color: "#ec5453",
      bullets: [
        "Developed a web application for real-time supervision and monitoring of data flows.",
        "Conducted technical investigation and diagnosis of anomalies within complex ETL workflows through in-depth analysis of logs and databases.",
        "Performed relational database modeling and querying to extract critical performance metrics."
      ]
    },
    {
      role: "Developer",
      company: "IFT",
      period: "January 2023 – July 2024",
      location: "Yaoundé, Cameroon",
      color: "#f9bf3f",
      bullets: [
        "Developed and maintained Drupal-based websites.",
        "Designed and implemented a Drupal payment module integrating local payment solutions.",
        "Configured and secured email encryption systems."
      ]
    },
    {
      role: "Data Scientist",
      company: "Camertronix",
      period: "July 2022 – January 2023",
      location: "Yaoundé, Cameroon",
      color: "#a84cb8",
      bullets: [
        "Automated collection and annotation of hospital bed and chair images for training a deep learning model aimed at preventing patient falls.",
        "Developed a scraping and data preprocessing pipeline for a computer vision system."
      ]
    }
  ],
  education: [
    {
      degree: "Artificial Intelligence Master 2",
      institution: "ISIMA – Clermont Auvergne University",
      period: "Ongoing",
      location: "Clermont-Ferrand, France",
      color: "#2fa499"
    },
    {
      degree: "Master's Degree in Data Science",
      institution: "University of Yaoundé I",
      period: "2024 – 2025",
      location: "Yaoundé, Cameroon",
      color: "#2c98f0"
    },
    {
      degree: "Master's Degree (Year 1) in Data Science",
      institution: "University of Yaoundé I",
      period: "2023 – 2024",
      location: "Yaoundé, Cameroon",
      color: "#f9bf3f"
    },
    {
      degree: "Bachelor's Degree in Data Science",
      institution: "University of Yaoundé I",
      period: "2022 – 2023",
      location: "Yaoundé, Cameroon",
      color: "#ec5453"
    }
  ],
  projects: [
    {
      title: "CamPlag — Anti-Plagiarism & AI Detection Platform",
      category: "Personal Project / Web Platform",
      description:
        "Full-stack hybrid platform combining NestJS for robust application management and FastAPI for low-latency NLP inference. Built a text-analysis engine leveraging linguistic markers (perplexity, burstiness) to detect plagiarized or AI-generated content.",
      tags: ["NestJS", "FastAPI", "NLP", "Perplexity & Burstiness", "Full-Stack"],
      link: "https://www.camplag.com",
      linkLabel: "Visit Platform",
      accent: "#2c98f0"
    },
    {
      title: "Yemba Transcriber",
      category: "Hackathon / University of Yaoundé I",
      description:
        "Automatic speech recognition (ASR) application converting spoken audio into text in Yemba, a low-resource Cameroonian language, facilitating linguistic documentation and digital accessibility.",
      tags: ["Speech Recognition (ASR)", "Low-Resource NLP", "Python", "Hugging Face"],
      link: "https://huggingface.co/spaces/RobinsonNgeukeu237/Yemba_transcription_model",
      linkLabel: "Live Demo",
      accent: "#2fa499"
    },
    {
      title: "Yemba Diarizer",
      category: "Master's Project / University of Yaoundé I",
      description:
        "Speaker diarization system that automatically segments and timestamps multi-speaker audio in Yemba, accelerating speech corpus creation and linguistic annotation.",
      tags: ["Speaker Diarization", "GNN", "Audio Processing", "Python"],
      link: "https://yemba-diarizer.webredirect.org/",
      linkLabel: "Project Link",
      accent: "#a84cb8"
    }
  ],
  publications: [
    {
      title: "Using Mutual Information in GNN to improve Speaker Diarization",
      authors:
        "Robinson Bradley Ngeukeu Mekenguim, Paulin Melatagia Yonta, Eric Wansouwe Wanbitching",
      institution: "University of Yaoundé I",
      venue: "To be published in Springer Nature",
      link: "http://cri-info.cm/?page_id=433",
      linkLabel: "Accepted Papers Link"
    }
  ],
  certifications: [
    {
      title: "Supervised Machine Learning",
      issuer: "Coursera (Online)",
      description:
        "Professional certification covering Regression and Classification algorithms.",
      link: "https://coursera.org/share/5d536cbf4622ef59216d2cacffb33a18",
      linkLabel: "Verify Certificate"
    }
  ],
  skills: [
    {
      category: "Data Science & Automation",
      color: "#2c98f0",
      items: [
        "Python",
        "R",
        "Machine Learning",
        "Flask",
        "Django",
        "Web Scraping",
        "Statistical Analysis"
      ]
    },
    {
      category: "Software Engineering & Web Development",
      color: "#2fa499",
      items: [
        "JavaScript",
        "Next.js",
        "NestJS",
        "FastAPI",
        "PHP / Drupal",
        "HTML5 / CSS3",
        "Bootstrap"
      ]
    },
    {
      category: "Databases & Diagnostics",
      color: "#ec5453",
      items: [
        "PostgreSQL",
        "MySQL",
        "SQL Querying",
        "Debugging & Logs",
        "Performance Analysis"
      ]
    },
    {
      category: "Methodology & Soft Skills",
      color: "#f9bf3f",
      items: [
        "Git",
        "Rigor & Autonomy",
        "Analytical Thinking",
        "Agile / Scrum Methodologies"
      ]
    }
  ]
};
