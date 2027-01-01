export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: "Quantum & AI" | "Embedded & Hardware" | "Cloud & Systems";
  period: string;
  featured: boolean;
  award?: string;
  heroImage?: string;
  summary: string;
  role: string;
  organization?: string;
  technologies: string[];
  metrics: { label: string; value: string; description: string }[];
  problem: string;
  architecture: {
    title: string;
    description: string;
    points: string[];
  };
  keyFeatures: string[];
  codeSnippet?: {
    language: string;
    filename: string;
    code: string;
  };
  results: string[];
  links: {
    github?: string;
    devpost?: string;
    demo?: string;
    paper?: string;
  };
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: "Internship" | "Leadership & Industry" | "Mentorship";
  current: boolean;
  description: string;
  highlights: string[];
  technologies: string[];
  metricsBadge?: string;
}

export interface Education {
  school: string;
  college: string;
  degree: string;
  field: string;
  location: string;
  graduation: string;
  highlights: string[];
  courses: string[];
}

export interface SkillCategory {
  title: string;
  tagline: string;
  iconName: string;
  skills: {
    name: string;
    level: "Advanced" | "Proficient" | "Specialized";
    badge?: string;
  }[];
}

export const PERSONAL_INFO = {
  name: "Vansh",
  fullName: "Vansh",
  title: "Computer Engineer | Cloud Infrastructure, Mechatronics & Systems",
  tagline: "I'm a computer engineer at UMass Amherst. I build robots, power electronics, and cloud automation.",
  bio: "I studied computer engineering at UMass Amherst, and I'm there until May 2027 for a master's in business analytics. I work on cloud automation, robots, and power electronics.",
  github: "https://github.com/vsingh2005",
  githubHandle: "vsingh2005",
  linkedin: "https://www.linkedin.com/in/vsingh2005",
  linkedinHandle: "vsingh2005",
  devpost: "https://devpost.com/vanshsingh",
  locations: ["Chicago, IL", "Amherst, MA"],
  resumePdf: "/resume.pdf",
  portfolioPdf: "/portfolio.pdf",
  status: "Looking for cloud, systems, and embedded roles",
  recruiterBrief: {
    targetRoles: [
      "Cloud and infrastructure engineer",
      "Systems or embedded software engineer",
      "Robotics engineer",
      "Data engineer",
    ],
    availability: "I can start full-time in January 2027. My master's is online, so I can work while I finish it",
    workAuth: "I'm a US citizen, so you won't need to sponsor me",
    relocation: "I'm in Chicago and Amherst. I can work remotely or move anywhere in the US.",
    coreStack: [
      { category: "Languages", items: ["C", "C++", "Python", "TypeScript", "SystemVerilog", "SQL"] },
      { category: "Cloud & DevOps", items: ["Terraform", "AWS (EC2, S3, IAM, Braket)", "Docker", "Linux", "CI/CD"] },
      { category: "Embedded & Hardware", items: ["ESP32 / STM32", "LTSpice", "I2C/SPI/UART", "PCB Design"] },
      { category: "Data & ML", items: ["PyTorch", "PennyLane", "NumPy", "Pandas", "Distributed Training"] },
    ],
    flagshipWins: [
      {
        metric: "2nd place globally",
        headline: "ASME IAM3D drone competition",
        detail: "I led the electronics on our drone. More than 40 universities competed.",
      },
      {
        metric: "About 3 hours saved each week",
        headline: "Docs pipeline at UMass IT",
        detail: "I built a pipeline that publishes our docs to Confluence, so nobody copies them by hand.",
      },
      {
        metric: "2nd place in presentation",
        headline: "Collegiate Wind Competition",
        detail: "I led the electrical subteam, with two other engineers, for our wind turbine.",
      },
    ],
  },
  stats: [
    { value: "2nd", label: "Global ASME Mechatronics", change: "40+ Universities" },
    { value: "3 hrs/week", label: "Manual Copying Saved", change: "UMass IT" },
    { value: "50+", label: "Students Taught", change: "Stem Studio" },
    { value: "2nd", label: "Place in Presentation", change: "Collegiate Wind Competition" },
  ]
};

export const EDUCATIONS: Education[] = [
  {
    school: "University of Massachusetts Amherst",
    college: "Isenberg School of Management",
    degree: "Master of Science",
    field: "Business Analytics (MSBA)",
    location: "Amherst, MA",
    graduation: "May 2027",
    highlights: [
      "I'm learning how to work with large amounts of data and turn it into decisions.",
      "It's an online program, so I can work while I study."
    ],
    courses: [
      "High-Volume Data Processing",
      "Predictive Modeling & AI",
      "Enterprise Data Architecture",
      "Quantitative Business Analytics",
      "Cloud Strategy & Optimization"
    ]
  },
  {
    school: "University of Massachusetts Amherst",
    college: "Riccio College of Engineering",
    degree: "Bachelor of Science",
    field: "Computer Engineering",
    location: "Amherst, MA",
    graduation: "May 2026",
    highlights: [
      "I focused on computer systems and embedded hardware.",
      "I led the electronics on the ASME drone and the electrical subteam on the wind turbine.",
      "My classes covered logic design, embedded systems, and circuit simulation."
    ],
    courses: [
      "Computer Architecture",
      "Embedded Systems Design",
      "SystemVerilog & Digital Logic",
      "Data Structures & Algorithms",
      "Signals & Systems",
      "Power Electronics & Circuit Simulation"
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "umass-it",
    role: "Cloud Engineering Intern",
    company: "University of Massachusetts Amherst IT",
    location: "Amherst, MA",
    period: "Sept 2025 - Present",
    type: "Internship",
    current: true,
    description: "I automate cloud and documentation work for the university's IT teams.",
    highlights: [
      "I built a CI/CD pipeline that publishes docs from Bitbucket to Confluence. It saves about 3 hours of copying each week.",
      "I made shared Docker templates, so teams deploy their apps the same way.",
      "I helped set up on-campus VM clusters with Terraform, and put Kubernetes on them.",
      "I take Jira tickets from the backlog to release."
    ],
    technologies: ["Bitbucket Pipelines", "Python", "Bash", "Docker", "Terraform", "Kubernetes", "AWS (EC2, S3)", "Git"],
    metricsBadge: "3 hours a week saved"
  },
  {
    id: "stem-studio",
    role: "Engineering Instructor",
    company: "Stem Studio",
    location: "Chicago, IL",
    period: "May 2023 - Present",
    type: "Leadership & Industry",
    current: true,
    description: "I teach Python and electronics, and I helped when the studio's website got hacked.",
    highlights: [
      "I've taught 50+ students Python, sensors, microcontrollers, and circuits.",
      "I cleaned up an attack on the studio's WordPress site. I traced it to a backdoor in the user database, removed it, and looked after the site for a while."
    ],
    technologies: ["Python", "ESP32", "Arduino", "Sensors", "WordPress", "SQL"],
    metricsBadge: "50+ students"
  },
  {
    id: "codeday",
    role: "Technical Mentor and Hackathon Organizer",
    company: "CodeDay",
    location: "Chicago, IL",
    period: "Aug 2020 - Aug 2023",
    type: "Mentorship",
    current: false,
    description: "I mentored student teams and helped run hackathons.",
    highlights: [
      "I mentored 20+ student teams that were building Python, JavaScript, and AI apps.",
      "I helped organize citywide hackathons for 150+ students.",
      "I judged 30+ team projects."
    ],
    technologies: ["Python", "JavaScript", "Git"],
    metricsBadge: "20+ student teams"
  }
];

export const INDUSTRY_PROJECTS: ProjectCaseStudy[] = [
  {
    "id": "equipment-maintenance-planner",
    "slug": "equipment-maintenance-planner",
    "title": "Equipment Maintenance Planner",
    "subtitle": "Still in progress",
    "category": "Cloud & Systems",
    "period": "Nov 2026 - Present",
    "featured": true,
    "summary": "I'm building one place to plan equipment inspections, repairs, parts, and downtime. Right now it's a prototype that runs on my own computer and keeps equipment records.",
    "role": "Developer",
    "technologies": [
      "Python",
      "SQLite",
      "HTTP/JSON APIs",
      "Pytest",
      "GitHub Actions"
    ],
    "metrics": [
      {"label": "Status", "value": "In progress", "description": "The base works, and the rest is on the way"},
      {"label": "Storage", "value": "SQLite", "description": "Records and their history are saved on disk"},
      {"label": "Interface", "value": "HTTP API", "description": "It answers in JSON"}
    ],
    "problem": "Maintenance notes end up spread over spreadsheets and paper, so nobody has the full picture of a machine.",
    "architecture": {
      "title": "Keep the records right first",
      "description": "A small Python API saves equipment records in SQLite. It checks what comes in and keeps a history of every change.",
      "points": [
        "It checks the required fields before it saves anything.",
        "If two people edit the same record, the older edit gets turned away.",
        "Automated tests cover the checks and the saving.",
        "It only runs locally, with made-up data."
      ]
    },
    "keyFeatures": [
      "Working now: saved equipment records, input checks, and change history.",
      "Next: inspections, work orders, spare parts, and downtime reports."
    ],
    "results": [
      "The code is on GitHub and its tests pass.",
      "Nobody uses it for real work yet, and it isn't hosted anywhere."
    ],
    "links": {
      "github": "https://github.com/vsingh2005/Equipment-Maintenance-Planner"
    }
  },
  {
    "id": "delivery-dispatch-tracking",
    "slug": "delivery-dispatch-tracking",
    "title": "Delivery Dispatch & Tracking",
    "subtitle": "Still in progress",
    "category": "Cloud & Systems",
    "period": "Nov 2026 - Present",
    "featured": true,
    "summary": "I'm building a tool for dispatchers to assign deliveries, follow them, and deal with the ones that go wrong. Right now it's a prototype that runs on my own computer and keeps delivery records.",
    "role": "Developer",
    "technologies": [
      "Python",
      "SQLite",
      "HTTP/JSON APIs",
      "Pytest",
      "GitHub Actions"
    ],
    "metrics": [
      {"label": "Status", "value": "In progress", "description": "The base works, and the rest is on the way"},
      {"label": "Storage", "value": "SQLite", "description": "Records and their history are saved on disk"},
      {"label": "Interface", "value": "HTTP API", "description": "It answers in JSON"}
    ],
    "problem": "A dispatcher's day keeps changing. Drivers get moved and deliveries fail, so the records have to keep up.",
    "architecture": {
      "title": "Keep the records right first",
      "description": "A small Python API saves delivery records in SQLite. It checks what comes in and keeps a history of every change.",
      "points": [
        "It checks the required fields before it saves anything.",
        "If two people edit the same record, the older edit gets turned away.",
        "Automated tests cover the checks and the saving.",
        "It only runs locally, with made-up data."
      ]
    },
    "keyFeatures": [
      "Working now: saved delivery records, input checks, and change history.",
      "Next: driver assignments, delivery updates, failed deliveries, and proof of delivery."
    ],
    "results": [
      "The code is on GitHub and its tests pass.",
      "Nobody uses it for real work yet, and it isn't hosted anywhere."
    ],
    "links": {
      "github": "https://github.com/vsingh2005/Delivery-Dispatch-Tracking"
    }
  },
  {
    "id": "product-catalog-search",
    "slug": "product-catalog-search",
    "title": "Product Catalog & Search",
    "subtitle": "Still in progress",
    "category": "Cloud & Systems",
    "period": "Nov 2026 - Present",
    "featured": true,
    "summary": "I'm building a product catalog that will take supplier imports and let you search it. Right now it's a prototype that runs on my own computer and keeps product records.",
    "role": "Developer",
    "technologies": [
      "Python",
      "SQLite",
      "HTTP/JSON APIs",
      "Pytest",
      "GitHub Actions"
    ],
    "metrics": [
      {"label": "Status", "value": "In progress", "description": "The base works, and the rest is on the way"},
      {"label": "Storage", "value": "SQLite", "description": "Records and their history are saved on disk"},
      {"label": "Interface", "value": "HTTP API", "description": "It answers in JSON"}
    ],
    "problem": "Search and imports only work if the product records are clean, so I started with the records.",
    "architecture": {
      "title": "Keep the records right first",
      "description": "A small Python API saves product records in SQLite. It checks what comes in and keeps a history of every change.",
      "points": [
        "It checks the required fields before it saves anything.",
        "If two people edit the same record, the older edit gets turned away.",
        "Automated tests cover the checks and the saving.",
        "It only runs locally, with made-up data."
      ]
    },
    "keyFeatures": [
      "Working now: saved product records, input checks, and change history.",
      "Next: supplier imports, product variants, inventory, and search."
    ],
    "results": [
      "The code is on GitHub and its tests pass.",
      "Nobody uses it for real work yet, and it isn't hosted anywhere."
    ],
    "links": {
      "github": "https://github.com/vsingh2005/Product-Catalog-Search"
    }
  }
];

export const PROJECTS: ProjectCaseStudy[] = [
  ...INDUSTRY_PROJECTS,
  {
    id: "quantum-hybrid-nn",
    slug: "quantum-hybrid-nn",
    title: "Hybrid Quantum Neural Network",
    subtitle: "Part quantum circuit, part normal neural network",
    category: "Quantum & AI",
    period: "Nov 2025 - Present",
    featured: true,
    summary: "An image classifier that puts a small quantum circuit in front of a normal neural network. Four of us started it at HackUMass XIII. We got training from about 77 seconds per pass down to about 35.",
    role: "One of a team of four",
    technologies: ["Python", "PyTorch", "PennyLane", "AWS Braket"],
    metrics: [
      { label: "Time per pass", value: "About 77 s to 35 s", description: "We run the quantum circuits once, ahead of time" },
      { label: "Accuracy", value: "About 79% to 74%", description: "What the faster version costs us" },
      { label: "Started at", value: "HackUMass XIII", description: "We're still working on it" }
    ],
    problem: "Simulating a quantum circuit is slow. In our first version, every circuit ran again on every pass over the training images, and most of the time went there.",
    architecture: {
      title: "A quantum filter in front",
      description: "We cut each image into 4x4 patches and send them through a small quantum circuit. What comes out goes into regular PyTorch layers.",
      points: [
        "The circuit is written in PennyLane and works like a filter that can learn.",
        "The first version runs the circuit during training. It's flexible but very slow.",
        "The second version runs it once and saves the results, so training just reads them.",
        "We compared both with a standard image classifier."
      ]
    },
    keyFeatures: [
      "The next idea is a mixture of several quantum experts. The theory is there, and the code is only partly done.",
      "We also want to run it on real quantum hardware through AWS Braket."
    ],
    results: [
      "The saved version trains more than twice as fast, and gives up about 5 points of accuracy.",
      "The quantum hardware was offline the weekend of the hackathon, so everything so far runs in simulation."
    ],
    links: {
      github: "https://github.com/xoth42/QNN-hack",
      devpost: "https://devpost.com/software/quantum-hybrid-neural-network"
    }
  },
  {
    id: "hacktheherd-wasteless",
    slug: "hacktheherd",
    title: "WasteLess, a food waste camera",
    subtitle: "A camera that recognizes food",
    category: "Quantum & AI",
    period: "Nov 2025",
    featured: true,
    award: "Hack the Herd Fall 2025",
    summary: "A camera and a neural network that recognize food, so a dining hall can see what gets thrown away. Two of us built it at Hack the Herd, and our team name was Frutiger Eco.",
    role: "I built the model, the live training, and the real-time recognition",
    organization: "Hack the Herd Fall 2025",
    technologies: ["Python", "TensorFlow / Keras", "OpenCV", "Raspberry Pi", "Flask"],
    metrics: [
      { label: "Recognition", value: "Live", description: "It runs on the camera board itself" },
      { label: "Photos", value: "Our own", description: "Taken in different light and from different angles" },
      { label: "Team", value: "Two people", description: "Built at Hack the Herd, fall 2025" }
    ],
    problem: "Dining halls throw away a lot of food, and usually nobody writes down what it was. Without that, it's hard to know what to cook less of.",
    architecture: {
      title: "From camera to chart",
      description: "The camera takes a picture, the network says what it sees, and the result goes to a dashboard.",
      points: [
        "We took our own training photos, because lighting and angle change a lot in a real kitchen.",
        "I started from a network that already knew everyday images (MobileNetV2) and trained it on our food.",
        "It can keep learning while it runs: label a few new frames and it retrains.",
        "Each prediction is logged, so you can see trends later."
      ]
    },
    keyFeatures: [
      "It shows its guess on a tiny screen next to the camera.",
      "With several cameras, the same plate could get counted twice. We planned a fix for that, and haven't built it."
    ],
    results: [
      "We had a working prototype by the end of the hackathon.",
      "So far it knows a few kinds of fruit, so a full dining hall menu is still a long way off."
    ],
    links: {
      github: "https://github.com/vsingh2005/HackTheHerd2025",
      devpost: "https://devpost.com/software/wasteless-lkvgnz"
    }
  },
  {
    id: "asme-mechatronics",
    slug: "asme-mechatronics",
    title: "Payload Drone & Excavation Rover",
    subtitle: "A racing drone in 2025, a digging rover in 2026",
    category: "Embedded & Hardware",
    period: "Sep 2024 - Present",
    featured: true,
    award: "2nd place globally at ASME IAM3D, for the drone",
    summary: "I've worked on two 3D-printed machines with the UMass ASME team. The first is a racing drone that picks up a small cube, and it came in 2nd globally against 40+ universities. The second is a rover that digs. I led the three people who built its controls.",
    role: "Electronics lead on the drone, then controls lead on the rover",
    organization: "ASME IAM3D team, UMass Amherst",
    technologies: ["Teensy 4.0", "ExpressLRS radio", "BTS7960 motor drivers", "LiPo and 5 V power", "SolidWorks", "3D printing (PLA)"],
    metrics: [
      { label: "Drone", value: "2nd place globally", description: "More than 40 universities competed" },
      { label: "Grabber test", value: "400+ cycles", description: "It opened and closed for about 10 minutes, and the servo barely warmed up" },
      { label: "Rover size", value: "29.5 x 24.7 x 30.4 cm", description: "The rules allowed a 30.48 cm cube" }
    ],
    problem: "IAM3D asks student teams to design a machine and 3D-print it. In 2025 it was a drone that could race and carry a one-inch cube. In 2026 it was a rover that could dig, lift, and store material, and still fit inside a 30.48 cm cube.",
    architecture: {
      title: "How we drive the rover",
      description: "My subteam built the rover's electronics. You steer it by radio, and a Teensy 4.0 turns your stick movements into wheels, arm, and claw.",
      points: [
        "The radio is an ExpressLRS receiver, which passes the stick positions to the Teensy.",
        "The motor drivers report how much current each motor pulls. When one jams, the current jumps and the Teensy shuts it off.",
        "The motors run on 14.8 V from the battery. The electronics get their own 5 V supply.",
        "Small stick movements are softened, so you can be precise and still go full speed."
      ]
    },
    keyFeatures: [
      "The rover's upper body turns on a ring, so the arm can swing around while the wheels stay put.",
      "The drone's electronics sit in one box. When a frame broke, we swapped it and kept the wiring.",
      "The grabber is a servo with flexible fingers. The year before, the team used an electromagnet, and it had to land within millimeters of the cube."
    ],
    results: [
      "The blade guards used to snap on, but they rattled in flight. We switched to screws.",
      "One bad solder joint kept burning out a capacitor, so we redid every connection in the drone.",
      "We went through several faulty Teensy boards on the rover, and fixed a motor drive that arrived broken.",
      "The rover's claw broke when it closed crooked, so we printed another one."
    ],
    links: {}
  },
  {
    id: "doe-wind-turbine",
    slug: "doe-wind-turbine",
    title: "Wind Turbine Power & Controls",
    award: "2nd place in presentation, 2026 Collegiate Wind Competition",
    subtitle: "Turning uneven wind into steady, safe power",
    category: "Embedded & Hardware",
    period: "Sep 2025 - Present",
    featured: true,
    summary: "A small wind turbine for the U.S. Department of Energy's Collegiate Wind Competition. I led the electrical subteam. We built the electronics that turn its uneven output into power you can use, and that shut it down safely. I also machined some of the parts.",
    role: "Electrical subteam lead, and some CNC machining",
    organization: "UMass Amherst Collegiate Wind Competition team",
    technologies: ["Arduino Uno", "C++", "Three-phase rectifier", "Buck converters", "Relays", "CNC machining"],
    metrics: [
      { label: "First spin", value: "about 9 m/s", description: "The wind speed where the first prototype started on its own" },
      { label: "Peak voltage", value: "7.5 V at 13 m/s", description: "Estimated power at that wind speed was 81 to 128 W" },
      { label: "Final rotor", value: "39.81 W predicted", description: "From the team's calculations for the redesigned rotor" }
    ],
    problem: "A turbine's voltage goes up and down with the wind. The controller has to squeeze out what it can in light wind, hold steady in strong wind, and stop everything if the load comes off or someone hits the stop button.",
    architecture: {
      title: "Power and control",
      description: "The generator makes three-phase AC. We turn that into DC and send it to a bank of resistors. An Arduino Uno watches the voltage and the rotor speed, and decides what to switch.",
      points: [
        "It moves between six states: startup, power curve, rated power, durability, stop, and automatic restart.",
        "In light wind (5 to 10 m/s), the Arduino picks the resistance that gets the most power.",
        "Above 48 V, a relay switches in a converter that holds the output near 45 V.",
        "A second converter makes 5 V for the Arduino and the relays.",
        "In an emergency, relays brake the turbine."
      ]
    },
    keyFeatures: [
      "If the load comes off, the turbine stops. It starts again by itself once the load is back.",
      "The stop button is wired so that a cut wire stops the turbine too.",
      "The generator has a speed sensor built in, so the controller always knows how fast it's spinning."
    ],
    results: [
      "UMass has its own wind tunnel, so we could test each prototype and fix it before the competition.",
      "Our first prototype needed more wind to start than we wanted. Most of the points are between 5 and 10 m/s.",
      "We redesigned the second one to start more easily, and matched the rotor, generator, and load better."
    ],
    links: {}
  },
  {
    id: "umass-cloud-iac",
    slug: "umass-cloud-iac",
    title: "Docs pipeline at UMass IT",
    subtitle: "Publishes Bitbucket docs to Confluence automatically",
    category: "Cloud & Systems",
    period: "Sept 2025 - Present",
    featured: false,
    summary: "Teams wrote their docs in Bitbucket, but clients read them in Confluence. I built a pipeline that publishes them, so nobody has to copy pages by hand anymore.",
    role: "Cloud Engineering Intern",
    organization: "University of Massachusetts Amherst IT",
    technologies: ["Bitbucket Pipelines", "Bash", "Confluence REST API", "Pandoc", "PlantUML", "jq", "Markdown"],
    metrics: [
      { label: "Time saved", value: "About 3 hours a week", description: "No more copying docs by hand" }
    ],
    problem: "Someone had to copy or rewrite every page from Bitbucket into Confluence. It was slow, and after a while the two copies didn't match.",
    architecture: {
      title: "From a merge to a live page",
      description: "When someone merges to the main branch, the pipeline starts. A Bash script finds every Markdown file and publishes it through the Confluence REST API.",
      points: [
        "Folders in the repo turn into parent pages, so everything stays where you expect it.",
        "Pandoc turns the Markdown into pages.",
        "PlantUML diagrams get drawn as images and attached.",
        "Images in the repo go to the right page."
      ]
    },
    keyFeatures: [
      "If a page already exists, the script updates it. If it doesn't, the script creates it in the right place.",
      "Writers still work in Git, so they keep its history and reviews.",
      "I also made shared Docker templates, and helped set up on-campus VM clusters with Terraform and Kubernetes."
    ],
    results: [
      "It saves about 3 hours of copying each week.",
      "Clients now read the same docs that the team keeps up to date."
    ],
    links: {}
  },
  {
    id: "stem-embedded-platform",
    slug: "stem-embedded-platform",
    title: "Teaching electronics at Stem Studio",
    subtitle: "Python, sensors, and circuits, all hands-on",
    category: "Embedded & Hardware",
    period: "May 2023 - Present",
    featured: false,
    summary: "I teach engineering at Stem Studio in Chicago. So far that's 50+ students, and I write the lessons too: Python, sensors, microcontrollers, and how to find out why a circuit doesn't work.",
    role: "Engineering instructor",
    organization: "Stem Studio",
    technologies: ["Python", "ESP32", "Arduino", "Sensors", "Circuits"],
    metrics: [
      { label: "Students", value: "50+", description: "Since May 2023" }
    ],
    problem: "Circuits and code are hard to learn from slides. It makes more sense once you've wired something up and watched it fail.",
    architecture: {
      title: "What we cover",
      description: "The lessons are hands-on, and students work with real parts.",
      points: [
        "Python, from the basics up.",
        "Sensors and microcontrollers, and how to connect them.",
        "Students learn to test a circuit and find what's wrong with it."
      ]
    },
    keyFeatures: [
      "I plan the lessons and write the guides that go with them."
    ],
    results: [
      "50+ students so far, and I'm still teaching."
    ],
    links: {}
  },
  {
    id: "security-incident-response",
    slug: "security-incident-response",
    title: "Cleaning up a hacked website",
    subtitle: "How I found the backdoor in a WordPress site",
    category: "Cloud & Systems",
    period: "2023 - 2024",
    featured: false,
    summary: "Someone broke into Stem Studio's website. I tracked down the backdoor, cleaned it out, and looked after the site for a while afterward.",
    role: "I did the cleanup",
    organization: "Stem Studio",
    technologies: ["WordPress", "PHP", "SQL"],
    metrics: [
      { label: "Cause", value: "A backdoor", description: "It was hidden in the site's user database" }
    ],
    problem: "The site was sending visitors to other pages and logging what they did. It was the studio's public website, so clients could run into it.",
    architecture: {
      title: "Following the files",
      description: "I looked for files with odd edit times, and then followed the trail.",
      points: [
        "Each changed file pointed me to another one.",
        "The trail ended in the user database, which was feeding content through a backdoor.",
        "I cleaned the database with SQL, and removed the loggers and the redirects."
      ]
    },
    keyFeatures: [
      "The changed files were only a symptom. The real problem was in the database."
    ],
    results: [
      "The redirects and loggers are gone.",
      "I kept an eye on the site for a while after that."
    ],
    links: {}
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming & Systems",
    tagline: "Languages I write in",
    iconName: "Code2",
    skills: [
      { name: "Python", level: "Advanced", badge: "Primary" },
      { name: "JavaScript (ES6+)", level: "Advanced", badge: "Web/Node" },
      { name: "SystemVerilog", level: "Specialized", badge: "Hardware Logic" },
      { name: "SQL", level: "Proficient", badge: "Data Modeling" },
      { name: "Java", level: "Proficient", badge: "OOP Systems" },
      { name: "Bash / Shell", level: "Advanced", badge: "Automation" },
      { name: "Qiskit", level: "Specialized", badge: "Quantum Circuits" }
    ]
  },
  {
    title: "Embedded & Hardware",
    tagline: "Boards, circuits, and the parts around them",
    iconName: "Cpu",
    skills: [
      { name: "Embedded C", level: "Advanced", badge: "Firmware" },
      { name: "ARM Cortex", level: "Proficient", badge: "Microcontrollers" },
      { name: "ESP32 / Arduino", level: "Advanced", badge: "IoT" },
      { name: "I2C / SPI / UART", level: "Advanced", badge: "Protocols" },
      { name: "LTSpice Simulation", level: "Advanced", badge: "Circuits & Power" },
      { name: "SolidWorks & CAD", level: "Proficient", badge: "3D Design" },
      { name: "CNC & 3D Prototyping", level: "Proficient", badge: "Fabrication" }
    ]
  },
  {
    title: "Cloud & Infrastructure",
    tagline: "Servers, containers, and automation",
    iconName: "Cloud",
    skills: [
      { name: "AWS EC2 / S3 / Lambda", level: "Advanced", badge: "Cloud Native" },
      { name: "AWS IAM & Security", level: "Advanced", badge: "Governance" },
      { name: "AWS Braket", level: "Specialized", badge: "Quantum Cloud" },
      { name: "Google Cloud (GCP)", level: "Proficient", badge: "Cloud Services" },
      { name: "Terraform", level: "Advanced", badge: "IaC" },
      { name: "Docker", level: "Advanced", badge: "Containers" },
      { name: "CI/CD & Git", level: "Advanced", badge: "DevOps" },
      { name: "Linux / Unix Internals", level: "Advanced", badge: "Systems" }
    ]
  },
  {
    title: "AI, ML & Analytics",
    tagline: "Models and data",
    iconName: "BrainCircuit",
    skills: [
      { name: "PyTorch", level: "Advanced", badge: "Deep Learning" },
      { name: "PennyLane", level: "Specialized", badge: "Quantum ML" },
      { name: "Neural Networks (CNN/QNN)", level: "Advanced", badge: "Models" },
      { name: "High-Volume Data Processing", level: "Proficient", badge: "Analytics" },
      { name: "Data Modeling", level: "Proficient", badge: "MSBA" },
      { name: "REST APIs", level: "Advanced", badge: "Backend" }
    ]
  }
];
