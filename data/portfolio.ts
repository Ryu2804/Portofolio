export interface Project {
  id: string;
  title: string;
  /** Project ini apa, dalam 3-6 kata; tampil di bawah judul. */
  subtitle: string;
  /** Nama pendek di label cartridge; kosongkan kalau title sudah pendek. */
  shortTitle?: string;
  field: string;
  /** Hasil / penghargaan, cth "Third place" atau "27% fewer tokens". */
  result: string;
  /** Dua kalimat: (1) apa yang dilakukan, mulai dengan kata kerja; (2) caranya dan hasilnya.
   *  Apit inti project dan keberhasilannya dengan **...** supaya tebal. */
  description: string;
  year: string;
  client: string;
  icon: string;
  coverGradient: string;
  /** Warna label cartridge. */
  labelClass: string;
  /** Opsional: foto sampul, cth "/projects/namafile.jpg" (file di public/). Kosongkan untuk pakai ikon. */
  image?: string;
  /** Opsional: video pendek (mp4) yang diputar di layar; image jadi posternya. */
  video?: string;
  /** Opsional: URL demo yang bisa langsung dicoba. */
  demoUrl?: string;
  /** Opsional: URL case study (GitHub/demo/artikel) untuk tombol di layar project. */
  caseUrl?: string;
}

export const PROFILE = {
  name: "Benedictus Ryu Gunawan",
  major: "Artificial Intelligence Engineering",
  email: "benedictusryugunawan@gmail.com",
  githubUsername: "Ryu2804", 
  instagram: "https://www.instagram.com/benedictus.ryu/",
  linkedin: "https://www.linkedin.com/in/benedictus-ryu-gunawan-644238374/",
  kaggle: "https://www.kaggle.com/benedictusryugunawan",
  location: "Surabaya, Indonesia",
} as const;

export const PROJECTS: Project[] = [
  {
    id: "amazing-hand",
    title: "AmazingHand Locomotion",
    subtitle: "Walking gaits for a robot hand",
    shortTitle: "Amazing Hand",
    field: "Reinforcement Learning, Robotics",
    result: "3.27 m walk in simulation",
    description:
      "Teaches a four-finger **robot hand to walk on its fingertips**. In simulation, the best PPO policy walks **3.9 times as far as a hand-tuned gait**, but on the physical hand only the hand-tuned gait walks so far.",
    year: "2026",
    client: "Machine Learning course, ITS",
    icon: "back_hand",
    coverGradient: "from-[#315b8c] via-[#23436a] to-[#413333]",
    labelClass: "bg-secondary text-on-secondary",
    image: "/projects/AmazingHand.png",
    video: "/projects/AmazingHand.mp4",
    caseUrl: "https://github.com/Final-Project-RKA/RL-AmazingHand",
  },
  {
    id: "lidar-rellis",
    title: "LiDAR RELLIS-3D",
    subtitle: "Off-road point cloud segmentation",
    shortTitle: "LiDAR Rellis",
    field: "3D Computer Vision, Sensor Fusion",
    result: "0.366 test mIoU over 14 classes",
    description:
      "**Labels every point of an off-road LiDAR scan** as one of 14 classes, such as grass, mud or person. Letting the model see neighboring points **doubled the score**, while adding a camera gave no measurable gain.",
    year: "2026",
    client: "Data Mining course, ITS",
    icon: "radar",
    coverGradient: "from-[#f2765e] via-[#c9533d] to-[#413333]",
    labelClass: "bg-[#d7c0a2] text-[#2b2121]",
    image: "/projects/LidarRellisLabels.png",
    demoUrl: "https://lidar-rellis-3d.streamlit.app/",
    caseUrl: "https://github.com/Final-Project-RKA/LIDAR-RELLIS",
  },
  {
    id: "fuzzythink",
    title: "FuzzyThink",
    subtitle: "Adaptive thinking budget for Qwen3",
    shortTitle: "Fuzzy Think",
    field: "LLM Efficiency, Fuzzy Logic",
    result: "26.9% fewer tokens",
    description:
      "Decides, for each question, **whether Qwen3-4B should think and for how many tokens**. A Mamdani fuzzy inference system makes the choice and **uses 26.9% fewer tokens** than always thinking, scoring 93.05% against 93.69%.",
    year: "2026",
    client: "Computational Intelligence course, ITS",
    icon: "psychology",
    coverGradient: "from-[#413333] via-[#315b8c] to-[#23436a]",
    labelClass: "bg-primary text-on-primary",
    image: "/projects/FuzzyThinkCover.png",
    caseUrl: "https://github.com/alfiwillianz/FuzzyThink",
  },
  {
    id: "garden-bunga",
    title: "Garden Bunga",
    subtitle: "Indonesian speech synthesis",
    field: "Speech AI",
    result: "Best implementation",
    description:
      "**Turns Indonesian text into speech** by fine-tuning F5-TTS, a multilingual model. Replacing two of its transformer blocks with Mamba **cut pitch error by 12%**, though the speech is less intelligible and slower to generate.",
    year: "2026",
    client: "Laboratory of Intelligent Computing and Vision",
    icon: "record_voice_over",
    coverGradient: "from-[#315b8c] via-[#23436a] to-[#413333]",
    labelClass: "bg-primary text-on-primary",
    image: "/projects/GardenBunga.png",
    caseUrl: "https://masterzaff.github.io/gardenbunga/",
  },
  {
    id: "SiLaju",
    title: "SiLaju",
    subtitle: "Road damage reporting",
    field: "Computer Vision",
    result: "Third place",
    description:
      "**Classifies road damage from photos and ranks which roads to repair first**. A ResNet-based classifier reaches **97% accuracy**, and a Graph Neural Network scores how important each road is.",
    year: "2026",
    client: "DINACOM 11.0 (1st in qualifiers)",
    icon: "add_road",
    coverGradient: "from-[#f2765e] via-[#c9533d] to-[#413333]",
    labelClass: "bg-secondary text-on-secondary",
    image: "/projects/SiLaju.png",
    caseUrl: "https://github.com/orgs/SILAJU-Hackathon/repositories",
  },
  {
    id: "post-disaster-segmentation",
    title: "Post-Disaster Segmentation",
    subtitle: "Building damage from satellite images",
    shortTitle: "Post Disaster",
    field: "Disaster AI",
    result: "Second place",
    description:
      "**Segments damaged areas** in images taken before and after a disaster. A Siamese model trained with self-supervised learning **improves on the xBD paper baseline by 6%** on average.",
    year: "2026",
    client: "Unity #14",
    icon: "satellite_alt",
    coverGradient: "from-[#413333] via-[#315b8c] to-[#23436a]",
    labelClass: "bg-[#d7c0a2] text-[#2b2121]",
    image: "/projects/DisasterSegmentation.png",
    caseUrl: "https://github.com/alfiwillianz/buildings/tree/main",
  },
  {
    id: "SiTukang",
    title: "SiTukang",
    subtitle: "Home repair marketplace",
    field: "Generative AI",
    result: "Third place",
    description:
      "**Connects customers with home repair workers** through a mobile app. A Retrieval-Augmented Generation assistant answers questions and **checks quotes against 234 reference prices**, flagging any more than 35% too high.",
    year: "2026",
    client: "Gunadarma Code Week 2.0",
    icon: "smart_toy",
    coverGradient: "from-[#f7a592] via-[#f2765e] to-[#413333]",
    labelClass: "bg-primary-container text-on-primary-container",
    image: "/projects/SiTukang.png",
    caseUrl: "https://github.com/orgs/UCGW-Hackathon/repositories",
  },
  {
    id: "indfood-clustering",
    title: "IndFood Clustering",
    subtitle: "Grouping Indonesian dishes by image",
    shortTitle: "IndFood",
    field: "Representation Learning",
    result: "Best implementation",
    description:
      "**Groups 4,052 unlabeled food photos into 15 clusters**, one for each expected Indonesian dish. DINO features, UMAP and K-Means reach a **silhouette score of 0.67** and a trustworthiness of 0.96.",
    year: "2026",
    client: "Lab Based Education, ICV Lab",
    icon: "ramen_dining",
    coverGradient: "from-[#f7a592] via-[#f2765e] to-[#413333]",
    labelClass: "bg-secondary-container text-on-secondary-container",
    image: "/projects/IndFood.png",
    caseUrl: "https://github.com/salsa-hanaa/indFood-clustering",
  },
];

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  level: string;
  skills: string[];
  accentClass: string;
}

// ← Edit skill kamu di sini: tambah/kurangi kategori & isi skills per bidang
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ml",
    title: "Data Science & Machine Learning",
    icon: "neurology",
    level: "LVL 87",
    skills: [
      "Python",
      "PyTorch",
      "Scikit-learn",
      "OpenCV",
      "YOLO",
      "LoRA / LoRA+",
      "BitsAndBytes",
      "Hugging Face",
    ],
    accentClass: "bg-primary text-on-primary",
  },
  {
    id: "Software Engineering",
    title: "Software Engineering",
    icon: "dns",
    level: "LVL 77",
    skills: [
      "Golang-Gin",
      "Python FastAPI",
      "GORM",
      "PostgreSQL", 
      "Github Actions", 
      "Docker", 
      "TypeScript", 
      "Next.js", 
    ],
    accentClass: "bg-secondary text-on-secondary",
  },
  {
    id: "algo-math",
    title: "Algorithm & Mathematics",
    icon: "calculate",
    level: "LVL 75",
    skills: [
      "Data Structures",
      "Linear Algebra",
      "Statistics",
      "Optimization",
      "Probability",
      "Calculus",
      "Computational Intelligence",
      "Discrete Mathematics",
      "Algorithm Design & Analysis"
    ],
    accentClass: "bg-tertiary-container text-on-tertiary-container",
  },
];

export interface Achievement {
  id: string;
  badge: string;
  points: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  icon: string;
  coverGradient: string;
  badgeClass: string;
  /** Opsional: foto sampul, cth "/competition/juara.jpg" (file di public/). Kosongkan untuk pakai ikon. */
  image?: string;
}

// ← Edit achievements kamu di sini
export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "unity-14-runner-up",
    badge: "2ND PLACE",
    points: "+1000 PTS",
    title: "Data Mining Competition UNITY#14",
    issuer: "YOGYAKARTA STATE UNIVERSITY",
    year: "2026",
    description:
      "Built a Siamese self-supervised model that segments post-disaster damage, improving on the xBD paper baseline by 6% on average.",
    icon: "emoji_events",
    coverGradient: "from-[#413333] via-[#315b8c] to-[#23436a]",
    badgeClass: "bg-tertiary-container text-on-tertiary-container",
    image: "/competition/unity.jpeg",
  },
  {
    id: "dinacom-11-third-place",
    badge: "3RD PLACE",
    points: "+750 PTS",
    title: "Hackathon DINACOM 11.0",
    issuer: "DIAN NUSWANTORO UNIVERSITY",
    year: "2026",
    description:
      "Built a ResNet-based road damage classifier with 97% accuracy, and a Graph Neural Network that ranks roads for maintenance.",
    icon: "military_tech",
    coverGradient: "from-[#f7a592] via-[#f2765e] to-[#413333]",
    badgeClass: "bg-primary text-on-primary",
    image: "/competition/dinacom.jpeg",
  },
  {
    id: "gunadarma-code-week-third-place",
    badge: "3RD PLACE",
    points: "+600 PTS",
    title: "Gunadarma Code Week 2.0",
    issuer: "GUNADARMA UNIVERSITY",
    year: "2026",
    description:
      "Built a low-latency Retrieval-Augmented Generation pipeline into a mobile app that connects customers with home repair workers.",
    icon: "workspace_premium",
    coverGradient: "from-[#f2765e] via-[#c9533d] to-[#413333]",
    badgeClass: "bg-secondary text-on-secondary",
    image: "/competition/GCW.JPG"
  },
  {
    id: "hology-9-fifth-place",
    badge: "5TH PLACE",
    points: "+500 PTS",
    title: "HOLOGY 9.0 Holomine (Data Mining)",
    issuer: "FACULTY OF COMPUTER SCIENCE, BRAWIJAYA UNIVERSITY",
    year: "2026",
    description:
      "Built a paddy field segmentation ensemble of EoMT-DINOv3 and a U-Net variant, scoring 0.803 mIoU on the public leaderboard and 0.634 on the private one.",
    icon: "emoji_events",
    coverGradient: "from-[#315b8c] via-[#23436a] to-[#413333]",
    badgeClass: "bg-primary text-on-primary",
    image: "/competition/hology-9.jpg",
  },
  {
    id: "statistic-explore-finalist",
    badge: "FINALIST",
    points: "+400 PTS",
    title: "Big Data Challenge Statistic Explore",
    issuer: "UNIVERSITAS SYIAH KUALA",
    year: "2025",
    description:
      "Built a classifier for data with severe gaps and class imbalance, ranking third in the qualifiers with a private Macro-F1 of 0.4218.",
    icon: "leaderboard",
    coverGradient: "from-[#315b8c] via-[#23436a] to-[#413333]",
    badgeClass: "bg-primary-container text-on-primary-container",
    image: "/competition/statexplore.png",
  },
  {
    id: "kcvanguard-best-implementation",
    badge: "BEST PROJECT",
    points: "+300 PTS",
    title: "KCVanguard Implementation Project",
    issuer: "INTELLIGENT COMPUTING AND VISION LABORATORY",
    year: "2026",
    description:
      "Built Garden Bunga, an Indonesian speech synthesis system that adapts a multilingual model with Mamba blocks.",
    icon: "verified",
    coverGradient: "from-[#315b8c] via-[#f2765e] to-[#413333]",
    badgeClass: "bg-secondary-container text-on-secondary-container",
    image: "/competition/kcvanguard.webp",
  },
];

// From the CV (public/CV.pdf), newest first in each list
export interface TimelineEntry {
  id: string;
  role: string;
  org: string;
  /** "Nov 2025 – now", "Jun 2022 – Jun 2025" or "Sep 2026": the month bars read this. */
  period: string;
  /** The one fact to show first; `points` then opens as detail. */
  highlight?: string;
  points: string[];
}

export const WORK: TimelineEntry[] = [
  {
    id: "quzuu",
    role: "Backend Developer & Data Engineer",
    org: "Quzuu Indonesia",
    period: "Nov 2025 – now",
    points: [
      "Built a reliable ETL migration pipeline that moved 50,000+ questions with data integrity and consistency.",
      "Resolved 50+ technical tickets with Agile methodology, keeping delivery continuous.",
    ],
  },
];

export const ORGANIZATIONS: TimelineEntry[] = [
  {
    id: "hmtc-apprentice",
    role: "Research and Technology Department Apprentice",
    org: "HMTC ITS",
    period: "Oct 2026 – now",
    points: ["Works on the department's programs: Elite TC Champions, PKTI-TD, and SkenaIT."],
  },
  {
    id: "avalon",
    role: "Data Science and Artificial Intelligence Division",
    org: "Avalon AI Community",
    period: "Nov 2025 – now",
    highlight: "Qualified through 3 exams in math, computer vision and GAN-Diffusion",
    points: [
      "Builds final projects on road prioritization with Graph Neural Networks and frontier computer vision.",
      "Qualified through 3 Avalon exams: Math for Machine Learning, Computer Vision, and GAN-Diffusion.",
    ],
  },
];

export const VOLUNTEERING: TimelineEntry[] = [
  {
    id: "ise-academy",
    role: "Data Science Mentor",
    org: "ISE! Academy ITS",
    period: "Sep 2026",
    highlight: "Judged 74 teams and mentored 10+",
    points: [
      "Judged final projects from 74 teams, over 200 participants.",
      "Mentored 10+ teams through hands-on projects.",
    ],
  },
  {
    id: "schematics",
    role: "Data Science Competition Staff",
    org: "Schematics ITS",
    period: "May 2026 – now",
    highlight: "Designed and evaluated the contest",
    points: [
      "Designed and evaluated the contest, with measures against cheating and data leakage.",
      "Worked with the other staff on the competition format and rules.",
      "Scraped data from the web and checked its quality for the qualification stage.",
    ],
  },
  {
    id: "elite-tc",
    role: "Volunteer, Elite TC Champions",
    org: "Research and Technology Department, HMTC ITS",
    period: "May 2026 – now",
    points: ["Keeps the latest competition information up to date."],
  },
];

export const EDUCATION: TimelineEntry[] = [
  {
    id: "its",
    role: "Artificial Intelligence Engineering (B.Sc.)",
    org: "Institut Teknologi Sepuluh Nopember",
    period: "Aug 2025 – now",
    highlight: "GPA 4.00 / 4.00",
    points: [
      "Focus: Artificial Intelligence, Data Science, Backend Development",
      "Assistant lecturer, EA234102 Fundamental Programming",
    ],
  },
  {
    id: "petra5",
    role: "Physics, Chemistry, Informatics, Advanced Mathematics",
    org: "Petra 5 Senior High School",
    period: "Jun 2022 – Jun 2025",
    highlight: "Highest achiever",
    points: [
      "Top of Advanced Mathematics and of Informatics",
      "Surabaya representative, National Science Olympiad in Informatics (OSN), East Java level",
    ],
  },
];
