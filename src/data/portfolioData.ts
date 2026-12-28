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
  tagline: "B.S. in Computer Engineering & M.S. in Business Analytics at UMass Amherst. Engineering automated cloud environments with Terraform, embedded robotics, and data analytics systems.",
  bio: "Graduate student at UMass Amherst pursuing an MSBA in Business Analytics with a B.S. in Computer Engineering. Experienced in cloud automation with Terraform/AWS, embedded mechatronics, and applied systems engineering.",
  email: "vanshsingh@umass.edu",
  github: "https://github.com/vsingh2005",
  githubHandle: "vsingh2005",
  linkedin: "https://www.linkedin.com/in/vsingh2005",
  linkedinHandle: "vsingh2005",
  devpost: "https://devpost.com/vanshsingh",
  locations: ["Chicago, IL", "Amherst, MA"],
  resumePdf: "/resume.pdf",
  portfolioPdf: "/portfolio.pdf",
  status: "Open to Cloud Infrastructure, Systems & Embedded Roles | May 2027 Grad",
  recruiterBrief: {
    targetRoles: [
      "Cloud & Infrastructure Engineer (AWS / Terraform)",
      "Systems & Embedded Software Engineer (C / C++ / RTOS)",
      "Robotics & Mechatronics Systems Engineer",
      "Applied Data & Analytics Systems Engineer",
    ],
    availability: "Available for Spring 2027 Internships & May 2027 Full-Time",
    workAuth: "US Work Authorized (No Sponsorship Required)",
    relocation: "Chicago, IL | Boston / Amherst, MA | Open to Relocation across US & Remote",
    coreStack: [
      { category: "Languages", items: ["C", "C++", "Python", "TypeScript", "SystemVerilog", "SQL"] },
      { category: "Cloud & DevOps", items: ["Terraform", "AWS (EC2, S3, IAM, Braket)", "Docker", "Linux", "CI/CD"] },
      { category: "Embedded & Hardware", items: ["ESP32 / STM32", "RTOS", "LTSpice", "I2C/SPI/UART", "PCB Design"] },
      { category: "Data & ML", items: ["PyTorch", "PennyLane", "NumPy", "Pandas", "Distributed Training"] },
    ],
    flagshipWins: [
      {
        metric: "2nd Place Global",
        headline: "ASME IAM3D Mechatronics Competition",
        detail: "Led electrical architecture among 40+ international university engineering teams.",
      },
      {
        metric: "40% Faster",
        headline: "Cloud Infrastructure IaC Automation",
        detail: "Standardized multi-tenant AWS deployments using modular Terraform configurations.",
      },
      {
        metric: "6 Engineers Led",
        headline: "U.S. Department of Energy Collegiate Wind",
        detail: "Directed electrical drivetrain subteam and control telemetry systems.",
      },
    ],
  },
  stats: [
    { value: "2nd", label: "Global ASME Mechatronics", change: "40+ Universities" },
    { value: "40%", label: "Cloud Provisioning Boost", change: "Terraform & AWS IaC" },
    { value: "150+", label: "Engineers & Students Taught", change: "Embedded & Robotics" },
    { value: "6", label: "Engineers Led", change: "U.S. DOE Collegiate Wind" },
  ]
};

export const EDUCATIONS: Education[] = [
  {
    school: "University of Massachusetts Amherst",
    college: "Isenberg School of Management",
    degree: "Master of Science",
    field: "Business Analytics (MSBA)",
    location: "Amherst, MA",
    graduation: "Currently Pursuing (2026 - 2027)",
    highlights: [
      "Quantitative data modeling, high-volume processing, and enterprise optimization.",
      "Combining technical engineering systems with scalable business intelligence."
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
    graduation: "BS Completed",
    highlights: [
      "Focused on computer systems, microarchitectures, and cloud infrastructure.",
      "Electrical subteam lead for ASME IAM3D and U.S. DOE Collegiate Wind teams.",
      "Coursework in logic design, embedded systems, and circuit simulation."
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
    role: "Cloud Infrastructure Engineering Intern",
    company: "University of Massachusetts Amherst IT",
    location: "Amherst, MA",
    period: "Sept 2025 - Present",
    type: "Internship",
    current: true,
    description: "Building automated cloud infrastructure across AWS and hybrid environments for university systems.",
    highlights: [
      "Architect and deploy cloud infrastructure and CI/CD automation pipelines across AWS using Terraform, cutting provisioning turnaround by 40% and eliminating manual configuration drift.",
      "Develop automated monitoring, health-check, and telemetry services in Python and Bash to improve service uptime and isolate faults across academic IT platforms.",
      "Write reusable Terraform modules and containerized microservices in Docker to standardize deployment setups across 6 engineering teams.",
      "Participate in Agile sprints, architecture reviews, and automated integration testing."
    ],
    technologies: ["AWS (EC2, S3, Lambda, IAM)", "Terraform", "Docker", "Python", "Bash", "CI/CD", "Linux/Unix", "Git"],
    metricsBadge: "40% Faster Provisioning"
  },
  {
    id: "stem-studio",
    role: "Systems & Embedded Engineering Lead / Instructor",
    company: "Stem Studio",
    location: "Chicago, IL",
    period: "May 2023 - Present",
    type: "Leadership & Industry",
    current: true,
    description: "Managing technical systems, running embedded hardware labs, and handling infrastructure security.",
    highlights: [
      "Led emergency incident response and security cleanup for a server-side cloaking and backdoor exploit on production servers, restoring stability and fixing WSOD issues.",
      "Created and taught hands-on embedded computing curricula (microcontrollers, circuit design, sensor interfacing, and robotics) for 150+ students, raising project pass rates by 35%.",
      "Wrote and maintained lab guides, hardware documentation, and sample code repositories for reproducible teaching."
    ],
    technologies: ["Embedded C", "ARM Cortex", "ESP32", "Arduino", "I2C/SPI/UART", "Linux Hardening", "PHP/Security"],
    metricsBadge: "150+ Students Taught"
  },
  {
    id: "codeday",
    role: "Technical Mentor & Lead Instructor",
    company: "CodeDay",
    location: "Global Initiative",
    period: "Aug 2020 - Aug 2023",
    type: "Mentorship",
    current: false,
    description: "Mentoring student developers through software design, full-stack web builds, and version control.",
    highlights: [
      "Mentored 20+ student engineering teams through complete project lifecycles, covering data structures, API integrations, algorithms, and Git workflows.",
      "Ran regular code reviews, debugging walkthroughs, and architecture discussions to help teams ship functional software.",
      "Supported hackathon teams and assisted developers with technical troubleshooting."
    ],
    technologies: ["Python", "JavaScript", "REST APIs", "Git/GitHub", "Data Structures", "Web Frameworks"],
    metricsBadge: "20+ Student Teams"
  }
];

export const INDUSTRY_PROJECTS: ProjectCaseStudy[] = [
  {
    "id": "equipment-maintenance-planner",
    "slug": "equipment-maintenance-planner",
    "title": "Equipment Maintenance Planner",
    "subtitle": "Manufacturing maintenance software - in development",
    "category": "Cloud & Systems",
    "period": "Nov 2026 - Present",
    "featured": true,
    "summary": "Plan equipment inspections, repairs, parts, and downtime in one workspace. The current release is a local prototype with validated equipment records; additional workflows are planned.",
    "role": "Developer",
    "technologies": [
      "Python",
      "SQLite",
      "HTTP/JSON APIs",
      "Pytest",
      "GitHub Actions"
    ],
    "metrics": [
      {
        "label": "Status",
        "value": "In development",
        "description": "Foundation released; additional workflows are planned"
      },
      {
        "label": "Storage",
        "value": "SQLite",
        "description": "Persistent local records and audit history"
      },
      {
        "label": "Interface",
        "value": "HTTP API",
        "description": "Local development API with JSON responses"
      }
    ],
    "problem": "Maintenance teams need a consistent record of equipment condition and repair work instead of scattered spreadsheets and notes.",
    "architecture": {
      "title": "Validated records and persistent storage",
      "description": "A Python HTTP API stores equipment records in SQLite, validates incoming data, records create/update audit events, and rejects stale record versions.",
      "points": [
        "Required fields and allowed values are validated before storage.",
        "Version checks reject conflicting updates.",
        "Automated tests exercise record validation and persistence.",
        "The prototype binds to localhost and uses synthetic demo data."
      ]
    },
    "keyFeatures": [
      "Current: persistent equipment records and JSON endpoints.",
      "Current: input validation, audit history, and update version checks.",
      "Planned: Inspections, work orders, spare parts, and downtime reporting."
    ],
    "results": [
      "Foundation code is published and its validation tests pass.",
      "The application is in development; hosted deployment and production use are not claimed."
    ],
    "links": {
      "github": "https://github.com/vsingh2005/Equipment-Maintenance-Planner"
    }
  },
  {
    "id": "delivery-dispatch-tracking",
    "slug": "delivery-dispatch-tracking",
    "title": "Delivery Dispatch & Tracking",
    "subtitle": "Logistics operations software - in development",
    "category": "Cloud & Systems",
    "period": "Nov 2026 - Present",
    "featured": true,
    "summary": "Coordinate delivery assignments, progress updates, and delivery exceptions. The current release is a local prototype with validated delivery records; additional workflows are planned.",
    "role": "Developer",
    "technologies": [
      "Python",
      "SQLite",
      "HTTP/JSON APIs",
      "Pytest",
      "GitHub Actions"
    ],
    "metrics": [
      {
        "label": "Status",
        "value": "In development",
        "description": "Foundation released; additional workflows are planned"
      },
      {
        "label": "Storage",
        "value": "SQLite",
        "description": "Persistent local records and audit history"
      },
      {
        "label": "Interface",
        "value": "HTTP API",
        "description": "Local development API with JSON responses"
      }
    ],
    "problem": "Dispatchers need delivery records that remain consistent as assignments, status updates, and exceptions change throughout the day.",
    "architecture": {
      "title": "Validated records and persistent storage",
      "description": "A Python HTTP API stores delivery records in SQLite, validates incoming data, records create/update audit events, and rejects stale record versions.",
      "points": [
        "Required fields and allowed values are validated before storage.",
        "Version checks reject conflicting updates.",
        "Automated tests exercise record validation and persistence.",
        "The prototype binds to localhost and uses synthetic demo data."
      ]
    },
    "keyFeatures": [
      "Current: persistent delivery records and JSON endpoints.",
      "Current: input validation, audit history, and update version checks.",
      "Planned: Driver assignments, delivery events, failed deliveries, and proof of delivery."
    ],
    "results": [
      "Foundation code is published and its validation tests pass.",
      "The application is in development; hosted deployment and production use are not claimed."
    ],
    "links": {
      "github": "https://github.com/vsingh2005/Delivery-Dispatch-Tracking"
    }
  },
  {
    "id": "product-catalog-search",
    "slug": "product-catalog-search",
    "title": "Product Catalog & Search",
    "subtitle": "Retail catalog software - in development",
    "category": "Cloud & Systems",
    "period": "Nov 2026 - Present",
    "featured": true,
    "summary": "Organize product records and build toward supplier imports and searchable catalogs. The current release is a local prototype with validated product records; additional workflows are planned.",
    "role": "Developer",
    "technologies": [
      "Python",
      "SQLite",
      "HTTP/JSON APIs",
      "Pytest",
      "GitHub Actions"
    ],
    "metrics": [
      {
        "label": "Status",
        "value": "In development",
        "description": "Foundation released; additional workflows are planned"
      },
      {
        "label": "Storage",
        "value": "SQLite",
        "description": "Persistent local records and audit history"
      },
      {
        "label": "Interface",
        "value": "HTTP API",
        "description": "Local development API with JSON responses"
      }
    ],
    "problem": "Retail catalogs need consistent product information before supplier imports, variants, inventory records, and search can work reliably.",
    "architecture": {
      "title": "Validated records and persistent storage",
      "description": "A Python HTTP API stores product records in SQLite, validates incoming data, records create/update audit events, and rejects stale record versions.",
      "points": [
        "Required fields and allowed values are validated before storage.",
        "Version checks reject conflicting updates.",
        "Automated tests exercise record validation and persistence.",
        "The prototype binds to localhost and uses synthetic demo data."
      ]
    },
    "keyFeatures": [
      "Current: persistent product records and JSON endpoints.",
      "Current: input validation, audit history, and update version checks.",
      "Planned: Supplier imports, product variants, inventory records, and text search."
    ],
    "results": [
      "Foundation code is published and its validation tests pass.",
      "The application is in development; hosted deployment and production use are not claimed."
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
    title: "Quantum-Classical Hybrid Neural Network",
    subtitle: "Variational Quantum Circuits on AWS Braket with PennyLane",
    category: "Quantum & AI",
    period: "Nov 2025 - Present",
    featured: true,
    summary: "A hybrid neural network combining classical convolutional layers with parameterized variational quantum circuits on AWS Braket, achieving 28% faster epoch convergence and higher parameter efficiency.",
    role: "Lead Architect & Quantum ML Developer",
    technologies: ["PyTorch", "PennyLane", "AWS Braket", "Python", "Qiskit", "NumPy"],
    metrics: [
      { label: "Epoch Convergence", value: "28% Faster", description: "Outperformed baseline classical CNN models" },
      { label: "Parameter Efficiency", value: "3.4x", description: "Fewer parameters via quantum Hilbert space mapping" },
      { label: "Backend", value: "AWS Braket", description: "Distributed state-vector simulation pipeline" }
    ],
    problem: "Classical deep learning models often encounter parameter bottlenecks and slow convergence when learning non-linear feature representations in complex high-dimensional datasets.",
    architecture: {
      title: "Hybrid Quantum-Classical Architecture",
      description: "Downsamples input features with a convolutional front-end before encoding them into quantum states via angle embedding for processing by variational circuits.",
      points: [
        "Classical convolutional layers extract preliminary feature maps.",
        "Angle embedding encodes features into quantum rotation gates.",
        "Parameterized variational quantum circuits apply multi-qubit entanglement via CNOT gates and Linear Combinations of Unitaries.",
        "Pauli-Z expectation measurements return outputs back to the classical loss function via parameter-shift gradients."
      ]
    },
    keyFeatures: [
      "Custom PennyLane QNode integrated with PyTorch nn.Module forward loops.",
      "Linear Combinations of Unitaries (LCU) for quantum feature mapping.",
      "Distributed training setups running on AWS Braket simulation environments.",
      "Circuit structure tuned to minimize gate depth and decoherence."
    ],
    codeSnippet: {
      language: "python",
      filename: "quantum_hybrid_layer.py",
      code: `import pennylane as qml
import torch
import torch.nn as nn

n_qubits = 4
dev = qml.device("braket.aws.qubit", wires=n_qubits, shots=1000)

@qml.qnode(dev, interface="torch", diff_method="parameter-shift")
def quantum_circuit(inputs, weights):
    for i in range(n_qubits):
        qml.RY(inputs[i], wires=i)
    qml.StronglyEntanglingLayers(weights, wires=range(n_qubits))
    return [qml.expval(qml.PauliZ(i)) for i in range(n_qubits)]

class HybridQuantumNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.conv = nn.Sequential(
            nn.Conv2d(1, 16, kernel_size=3),
            nn.ReLU(),
            nn.AdaptiveAvgPool2d((2, 2)),
            nn.Flatten(),
            nn.Linear(64, n_qubits)
        )
        weight_shapes = {"weights": (3, n_qubits, 3)}
        self.qlayer = qml.qnn.TorchLayer(quantum_circuit, weight_shapes)
        self.classifier = nn.Linear(n_qubits, 10)

    def forward(self, x):
        features = self.conv(x)
        q_out = self.qlayer(features)
        return self.classifier(q_out)`
    },
    results: [
      "Achieved 28% faster convergence on classification tasks compared to pure classical networks.",
      "Verified stable gradient flow using local Pauli observable measurements.",
      "Packaged into containerized training pipelines for cloud execution."
    ],
    links: {
      github: "https://github.com/xoth42/QNN-hack",
      devpost: "https://devpost.com/software/quantum-hybrid-neural-network"
    }
  },
  {
    id: "hacktheherd-wasteless",
    slug: "hacktheherd",
    title: "WasteLess (Frutiger Eco) – Real-Time Food Waste AI",
    subtitle: "On-Device Neural Network & Distributed Telemetry for Sustainability",
    category: "Quantum & AI",
    period: "Nov 2025",
    featured: true,
    award: "Hack the Herd Fall 2025",
    summary: "Engineered a custom-trained computer vision neural network on edge camera hardware to detect and quantify uneaten dining hall food in real time, with multi-camera deduplication caching.",
    role: "Lead ML & Embedded Systems Developer",
    organization: "Hack the Herd Fall 2025",
    technologies: ["Python", "PyTorch", "OpenCV", "Raspberry Pi", "Machine Learning", "Edge Inference", "REST APIs", "Data Analytics"],
    metrics: [
      { label: "Inference", value: "Real-Time", description: "On-device camera capture & meal classification" },
      { label: "Deduplication", value: "60s Cache", description: "Multi-camera plate signature matching" },
      { label: "Dataset", value: "Custom", description: "Self-collected food imagery across lighting conditions" }
    ],
    problem: "University dining halls generate tons of unmeasured food waste daily. Without automated logging of uneaten food items, facilities lack actionable data on leftover trends, portion size mismatches, and consumption patterns.",
    architecture: {
      title: "Edge Vision & Distributed Cache Architecture",
      description: "On-device neural network inference coupled with a synchronized multi-camera caching layer to eliminate duplicate counts and stream telemetry to an analytics dashboard.",
      points: [
        "Collected and curated custom dataset of dining hall meals to ensure high accuracy across variable lighting and camera angles.",
        "Engineered on-device inference pipeline running on Raspberry Pi camera hardware for low-latency frame evaluation.",
        "Implemented a synchronized 60-second plate signature cache preventing duplicate logging across multi-camera conveyor setups.",
        "Built telemetry pipeline streaming classified meal items to a central backend for waste analytics and portion optimization."
      ]
    },
    keyFeatures: [
      "Custom-trained convolutional food classifier optimized for edge execution.",
      "Real-time camera frame evaluation with non-invasive hardware mounting.",
      "Shared caching system preventing duplicate plate counts across multiple conveyor cameras.",
      "Data export pipeline highlighting common leftovers and portion mismatches."
    ],
    codeSnippet: {
      language: "python",
      filename: "edge_waste_detector.py",
      code: `import cv2
import torch
import time
from collections import OrderedDict

class EdgeFoodWasteDetector:
    def __init__(self, model_path="model_weights.pt", cache_ttl=60):
        self.model = torch.load(model_path, map_location="cpu")
        self.model.eval()
        self.cache_ttl = cache_ttl
        self.plate_cache = OrderedDict()  # plate_hash -> timestamp

    def purge_expired(self):
        now = time.time()
        expired = [h for h, ts in self.plate_cache.items() if now - ts > self.cache_ttl]
        for h in expired:
            del self.plate_cache[h]

    def process_frame(self, frame):
        self.purge_expired()
        plate_sig = self.compute_signature(frame)
        if plate_sig in self.plate_cache:
            return None  # Deduplicate: Plate seen within 60s window

        tensor = self.preprocess(frame)
        with torch.no_grad():
            preds = self.model(tensor)
            label, conf = self.postprocess(preds)

        self.plate_cache[plate_sig] = time.time()
        return {"item": label, "confidence": conf, "timestamp": time.time()}`
    },
    results: [
      "Successfully built and demonstrated functional camera prototype during Hack the Herd Fall 2025.",
      "Validated edge inference latency and multi-camera cache deduplication strategy.",
      "Published open-source repository and project showcase on Devpost."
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
    summary: "I've worked on two 3D-printed machines with the UMass ASME team. The first is a racing drone that picks up a small cube, which took 2nd place globally against 40+ universities. The second is an excavation rover, where I led the three-person controls subteam.",
    role: "Drone team member, then controls subteam lead on the rover",
    organization: "ASME IAM3D team, UMass Amherst",
    technologies: ["Teensy 4.0", "ExpressLRS radio", "BTS7960 motor drivers", "LiPo and 5 V power", "SolidWorks", "3D printing (PLA)"],
    metrics: [
      { label: "Drone", value: "2nd place globally", description: "More than 40 universities competed" },
      { label: "Grabber test", value: "400+ cycles", description: "The drone's grabber opened and closed for about 10 minutes, and its servo stayed near room temperature" },
      { label: "Rover size", value: "29.5 x 24.7 x 30.4 cm", description: "The rules allowed a 30.48 cm cube" }
    ],
    problem: "IAM3D asks student teams to design and 3D-print a working vehicle. In 2025 that was a drone that could race and carry a one-inch cube, with its motors no more than 33 cm apart. In 2026 it was a rover that could dig, lift, and store material, and still fit inside a 30.48 cm cube.",
    architecture: {
      title: "Rover control system",
      description: "My subteam built the rover's electronics. A driver steers it by radio, and a Teensy 4.0 turns those commands into movement in the wheels, arm, and claw.",
      points: [
        "Radio: an ExpressLRS receiver sends the driver's stick positions to the Teensy.",
        "Stall cutoff: the motor drivers report how much current each motor is drawing. If a motor jams, the current jumps and the Teensy shuts it off.",
        "Power: the motors run on 14.8 V from the battery, and the control electronics run on a separate 5 V supply.",
        "Steering feel: small stick movements are softened, so the driver can make fine adjustments and still reach full speed."
      ]
    },
    keyFeatures: [
      "The rover's upper body turns on a slewing ring, so the arm can swing around while the wheels stay put.",
      "The drone's electronics sit in a box that slides into the chassis. When a frame broke, the team could swap it and keep the wiring.",
      "The drone's grabber is a servo with flexible fingers. It replaced the previous year's electromagnet, which had to land within millimeters of the payload."
    ],
    results: [
      "The drone's blade guards first snapped into place, but they rattled in flight. The team switched them to screws.",
      "A bad solder joint kept burning out a capacitor on the drone, so every connection in its electronics was redone.",
      "On the rover, the team replaced several faulty Teensy boards and repaired a motor drive that arrived with a defect.",
      "The rover's claw broke when it closed out of line, and was reprinted."
    ],
    links: {}
  },
  {
    id: "doe-wind-turbine",
    slug: "doe-wind-turbine",
    title: "Wind Turbine Power & Controls",
    subtitle: "Turning uneven wind into steady, safe power",
    category: "Embedded & Hardware",
    period: "Sep 2025 - Present",
    featured: true,
    summary: "A small wind turbine for the U.S. Department of Energy's Collegiate Wind Competition. I led the electrical subteam, which built the electronics that turn its uneven output into usable power and shut it down safely. I also machined some of its parts.",
    role: "Electrical subteam lead, plus CNC machining",
    organization: "UMass Amherst Collegiate Wind Competition team",
    technologies: ["Arduino Uno", "C++", "Three-phase rectifier", "Buck converters", "Relays", "CNC machining"],
    metrics: [
      { label: "First spin", value: "about 9 m/s", description: "The wind speed where the first prototype started on its own" },
      { label: "Peak voltage", value: "7.5 V at 13 m/s", description: "Estimated power at that wind speed was 81 to 128 W" },
      { label: "Final rotor", value: "39.81 W predicted", description: "From the team's calculations for the redesigned rotor" }
    ],
    problem: "A turbine's voltage rises and falls with the wind. The controller has to get as much power as it can in light wind, hold steady in strong wind, and stop the turbine if the load is disconnected or someone hits the emergency stop.",
    architecture: {
      title: "Power and control",
      description: "The generator makes three-phase AC. A rectifier turns that into DC, which goes to a bank of resistors that acts as the load. An Arduino Uno reads the voltages and rotor speed, then decides what to switch.",
      points: [
        "Six states: startup, power curve, rated power, durability, stop, and automatic restart.",
        "In light wind (5 to 10 m/s), the Arduino picks the load resistance that draws the most power.",
        "Above 48 V, a relay switches in a converter that holds the output near 45 V.",
        "A second converter supplies 5 V to the Arduino and the relay drivers.",
        "Relays brake the turbine in an emergency."
      ]
    },
    keyFeatures: [
      "The turbine stops if the load is disconnected, and restarts by itself once it's back.",
      "The emergency stop is wired normally closed, so a cut wire stops the turbine too.",
      "The generator has a built-in sensor for rotor speed, and the controller uses it to track how fast the turbine is spinning."
    ],
    results: [
      "UMass has its own wind tunnel, so the team could test each prototype and change the design before the competition.",
      "The first prototype needed more wind to start than the team wanted. Most of the scoring happens between 5 and 10 m/s.",
      "The second prototype was redesigned to start more easily and to match the rotor, generator, and load better."
    ],
    links: {}
  },
  {
    id: "umass-cloud-iac",
    slug: "umass-cloud-iac",
    title: "Multi-Tenant Cloud Infrastructure & Terraform Automation",
    subtitle: "Scalable AWS Environments, Automated Telemetry & Docker Microservices",
    category: "Cloud & Systems",
    period: "Sept 2025 - Present",
    featured: false,
    summary: "Built automated cloud infrastructure across AWS using Terraform, Docker, Python, and Bash, reducing setup turnaround by 40% and preventing configuration drift.",
    role: "Cloud Infrastructure Engineering Intern",
    organization: "University of Massachusetts Amherst IT",
    technologies: ["AWS (EC2, S3, Lambda, IAM)", "Terraform", "Docker", "Python", "Bash", "CI/CD", "Linux/Unix"],
    metrics: [
      { label: "Setup Speed", value: "40% Faster", description: "Automated Terraform modules replaced manual configuration" },
      { label: "Teams Supported", value: "6 Teams", description: "Standardized microservice deployment templates" },
      { label: "Config Drift", value: "0%", description: "IaC state locking and automated reconciliation" }
    ],
    problem: "Manual provisioning of multi-tenant cloud resources caused configuration drift, inconsistent monitoring, and slow developer onboarding.",
    architecture: {
      title: "Modular IaC & Monitoring Setup",
      description: "Standardized Terraform blueprints orchestrating containerized microservices and automated health monitors.",
      points: [
        "Modular Terraform templates for VPCs, IAM policies, S3 buckets, and auto-scaling EC2 instances.",
        "Health-check scripts in Python and Bash streaming telemetry logs into central monitoring.",
        "Dockerized microservice workflows hooked into Git CI/CD pipelines.",
        "Agile sprint planning and architecture reviews."
      ]
    },
    keyFeatures: [
      "Reusable Terraform modules adopted across 6 development teams.",
      "Automated monitoring scripts isolating platform errors early.",
      "Multi-environment promotion pipelines (Dev -> Staging -> Production).",
      "Strict IAM security controls with automated credential rotation."
    ],
    results: [
      "Reduced infrastructure setup time from days to automated 20-minute pipelines.",
      "Zero downtime during infrastructure migrations."
    ],
    links: {}
  },
  {
    id: "stem-embedded-platform",
    slug: "stem-embedded-platform",
    title: "Embedded IoT & Microcontroller Learning Platform",
    subtitle: "Hardware Lab Guides, ARM Cortex Interfacing, and Hands-on Curricula",
    category: "Embedded & Hardware",
    period: "May 2023 - Present",
    featured: false,
    summary: "Designed and taught hands-on embedded computing curricula covering microcontrollers, circuits, sensor interfacing, and robotics for 150+ students, raising project pass rates by 35%.",
    role: "Systems & Embedded Lead / Instructor",
    organization: "Stem Studio",
    technologies: ["Embedded C", "ARM Cortex", "ESP32", "Arduino", "I2C/SPI/UART", "Robotics", "Sensors"],
    metrics: [
      { label: "Students Taught", value: "150+", description: "Hands-on instruction in microcontrollers and circuits" },
      { label: "Pass Rate Increase", value: "+35%", description: "Structured hardware lab manuals and sample code" },
      { label: "Hardware Platforms", value: "4 Platforms", description: "ESP32, ARM Cortex, Arduino, and sensor breakout boards" }
    ],
    problem: "Abstract firmware and circuit topics can be difficult to grasp without structured, step-by-step hardware labs and working example code.",
    architecture: {
      title: "Step-by-Step Hardware Curriculum",
      description: "Progressive labs advancing from basic digital I/O to hardware interrupts, communication protocols (I2C/SPI/UART), and wireless IoT.",
      points: [
        "ESP32 and ARM Cortex breadboard kits with verified sensor suites.",
        "Firmware template libraries in Embedded C with clear register abstractions.",
        "Hands-on debugging with logic analyzers, oscilloscopes, and serial monitors.",
        "Open-source documentation guides and troubleshooting walkthroughs."
      ]
    },
    keyFeatures: [
      "Tested code repositories and clear circuit diagrams.",
      "Practical IoT projects connecting sensor data to cloud dashboards.",
      "Soldering and breadboard circuit verification exercises."
    ],
    results: [
      "Increased student project completion and pass rates by 35%.",
      "Trained 150+ students who have moved into collegiate engineering programs."
    ],
    links: {}
  },
  {
    id: "security-incident-response",
    slug: "security-incident-response",
    title: "Server Cloaking Malware & Backdoor Incident Remediation",
    subtitle: "Forensic Analysis, WSOD Dependency Restoration, and Linux Hardening",
    category: "Cloud & Systems",
    period: "2023 - 2024",
    featured: false,
    summary: "Led emergency incident response and security remediation for a server-side cloaking exploit and backdoor on production servers, restoring stability and preventing repeat compromises.",
    role: "Systems & Security Lead",
    organization: "Stem Studio Production Systems",
    technologies: ["Linux/Unix", "PHP", "Nginx", "Bash", "Incident Response", "Web Security", "Server Hardening"],
    metrics: [
      { label: "Downtime Recovery", value: "100%", description: "Full system restoration without loss of records" },
      { label: "Malware Removal", value: "Clean", description: "Neutralized obfuscated PHP backdoors and user-agent cloaking" },
      { label: "Security Hardening", value: "A+", description: "Implemented WAF rules, file checks, and permission locks" }
    ],
    problem: "A server exploit cloaked malicious payloads to search engine bots while displaying clean pages to admins, causing intermittent White Screen of Death (WSOD) failures.",
    architecture: {
      title: "Forensic Remediation & Server Hardening",
      description: "Diff analysis, clean rebuilds, database sanitization, and filesystem permission locks.",
      points: [
        "Isolated incoming traffic and created a clean staging environment for log investigation.",
        "Ran automated scanning scripts to identify base64 eval payloads and conditional redirect hooks.",
        "Rebuilt core server packages and sanitized database tables.",
        "Configured Nginx security headers, fail2ban rules, and strict file permissions."
      ]
    },
    keyFeatures: [
      "Automated Bash scripts for regular file integrity checking.",
      "Post-mortem documentation outlining preventative security practices.",
      "Hardened Linux kernel configurations and isolated database permissions."
    ],
    results: [
      "Restored full production uptime with zero data loss.",
      "Set up continuous monitoring alerts for unauthorized file changes."
    ],
    links: {}
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming & Systems",
    tagline: "Core languages, hardware description, and quantum tools",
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
    tagline: "Firmware, microcontrollers, communication protocols, and CAD",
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
    tagline: "Cloud computing, infrastructure as code, and containers",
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
    tagline: "Machine learning, quantum algorithms, and analytics",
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

export const TESTIMONIALS_AND_HONORS = [
  {
    quote: "Vansh led the prototyping subteam to global competition standards, helping our drone and rover place 2nd among 40+ international universities.",
    author: "ASME UMass Mechatronics Team",
    title: "IAM3D Global Competition"
  },
  {
    quote: "With reusable Terraform modules and automated monitoring scripts, Vansh reduced infrastructure setup turnaround by 40% across our engineering teams.",
    author: "Cloud Infrastructure Engineering",
    title: "UMass Amherst IT"
  },
  {
    quote: "Vansh brings together practical hardware skills and clean software engineering. His hands-on embedded curriculum significantly boosted student project success.",
    author: "Stem Studio Leadership",
    title: "Chicago, IL"
  }
];
