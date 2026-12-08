/* ==========================================================================
   Mateti Venkat Tanay — Structured Portfolio Data
   Source of truth: Tanay_Resume.pdf
   Contract: /Users/tanaymateti/TAN-AGENTS/hive/board.md
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Mateti Venkat Tanay",
    shortName: "Tanay Mateti",
    headline: "Computer Science & Software Engineering",
    tagline:
      "Building practical full-stack web applications, structured database systems, and real-time computer vision pipelines with Java, Python, SQL, and C.",
    location: "Hyderabad, India",
    email: "tanaymateti@gmail.com",
    phone: "+91 6301501740",
    github: "https://github.com/TanayM75",
    githubHandle: "github.com/TanayM75",
    availability: "Open to Software Engineering & Full-Stack Roles",
    summary:
      "Detail-oriented Computer Science and Engineering student specializing in data structures, algorithms, and software engineering. Skilled in Java, Python, SQL, and C, with a strong foundation in object-oriented programming and web development. Combines analytical skills with effective communication to contribute to team projects and deliver innovative solutions.",
    highlights: [
      { value: "7.9", label: "B.Tech CGPA" },
      { value: "6", label: "Projects" },
      { value: "11", label: "Certifications" },
      { value: "5", label: "Technical MOOCs" }
    ]
  },

  experience: [
    {
      role: "Founder Intern",
      company: "high on memes",
      period: "06/2024 – 12/2024",
      location: "Hyderabad, India",
      bullets: [
        "Created engaging content for social media platforms to enhance audience interaction.",
        "Utilized digital tools to schedule posts and track audience responses, enhancing content strategy.",
        "Maintained applicant tracking systems and monitored recruiting metrics, supporting process optimization.",
        "Organized company files using a document management system, ensuring easy access to data.",
        "Wrote and submitted reports on industry trends to inform and shape business planning."
      ]
    }
  ],

  education: {
    degree: "Bachelor of Technology in Computer Science",
    institution: "KL University",
    period: "04/2022 – 05/2026",
    location: "Hyderabad, India",
    cgpa: "7.9",
    moocs: [
      "Introduction to Java Enterprise Edition (EE)",
      "Exploratory Data Analysis for Machine Learning",
      "Java Servlet Pages (JSPs)",
      "Spring MVC, Spring Boot",
      "REST Controllers"
    ]
  },

  skills: [
    {
      category: "Programming Languages",
      items: ["Java", "Python", "C", "C++", "SQL", "HTML", "CSS", "JavaScript", "PHP"]
    },
    {
      category: "Web & Backend Engineering",
      items: [
        "Web Development",
        "Spring Boot",
        "Spring MVC",
        "REST Controllers",
        "Java EE & JSPs",
        "Website Administration"
      ]
    },
    {
      category: "Data, Databases & AI",
      items: [
        "Database Management",
        "MySQL",
        "Data Analysis",
        "OpenCV",
        "TensorFlow",
        "Keras",
        "Exploratory Data Analysis"
      ]
    },
    {
      category: "Cloud, Design & Tooling",
      items: [
        "AWS Cloud",
        "Figma (UI/UX)",
        "Postman API",
        "Jira",
        "Computer Networking",
        "Network Security"
      ]
    }
  ],

  projects: [
    {
      id: "minisql-database",
      title: "MiniSQL — Relational Database Engine in Java",
      duration: "Personal Project",
      category: "Systems",
      repoUrl: "https://github.com/TanayM75/minisql",
      tech: ["Java 21", "B+Tree", "WAL", "SQL Parser", "ACID Transactions"],
      summary:
        "Embedded, disk-backed relational SQL database built from scratch in pure Java 21 with 4 KB paged storage, B+Tree indexes, CRC32 WAL crash recovery, and an interactive REPL.",
      details:
        "Engineered a zero-dependency, disk-backed relational SQL database from scratch in pure Java 21. Implements a 4 KB fixed-page FileChannel storage engine with LRU buffer pool and free-page reuse, a multi-level B+Tree supporting primary and secondary indexes, CRC32-checksummed Write-Ahead Logging (WAL) with committed-only redo and torn-write crash recovery, a hand-written SQL lexer, recursive-descent parser, and execution engine supporting JOINs, GROUP BY/HAVING aggregates, EXPLAIN plans, and ACID transactions — verified by 28 unit, crash-recovery, and concurrency tests.",
      highlights: [
        "Built a 4 KB paged disk storage engine with LRU buffer pool, free-page reuse, atomic O_NOFOLLOW/0600 file creation, and B+Tree byte-balanced splits.",
        "Implemented CRC32-checksummed WAL crash recovery with committed-only redo, torn-tail truncation, savepoint statement atomicity, and ACID BEGIN/COMMIT/ROLLBACK.",
        "Wrote a full SQL lexer, depth-capped recursive-descent parser, and query engine supporting INNER/LEFT JOIN, GROUP BY/HAVING, aggregates, secondary indexes, and EXPLAIN.",
        "Verified with 28/28 passing tests (1,200-key B+Tree splits, crash recovery, 8-thread concurrency, and security/DoS bounds) and zero compiler warnings."
      ]
    },
    {
      id: "jredis-java-redis",
      title: "JRedis — Redis Server in Java",
      duration: "Personal Project",
      category: "Systems",
      repoUrl: "https://github.com/TanayM75/java-redis",
      tech: ["Java 21", "Virtual Threads", "RESP2", "TCP Sockets", "AOF Persistence"],
      summary:
        "Zero-dependency, RESP2-compatible in-memory Redis server in pure Java 21 with multi-client virtual threads, TTL expiration, and AOF crash recovery.",
      details:
        "Built a multi-client, RESP2-compatible in-memory Redis server from scratch in pure Java 21 with zero external dependencies. Implements a hardened streaming RESP2 and inline protocol parser, a thread-safe storage engine supporting Strings, Lists, Hashes, Sets, and lazy/active TTL expiration, atomic Append-Only File (AOF) persistence with truncated-tail crash recovery, and a Java 21 virtual-thread TCP server supporting pipelining and connection limits — verified by 33 unit, concurrency, and TCP integration tests.",
      highlights: [
        "Implemented a streaming RESP2 & inline protocol parser/encoder with chunked reads, cumulative frame budgets, and DoS protections.",
        "Built a thread-safe store supporting 44 Redis commands across Strings, Keys/TTL, Lists, Hashes, and Sets with strict WRONGTYPE enforcement.",
        "Added atomic AOF persistence with startup replay, truncated trailing-frame recovery, and POSIX 0600 file permissions.",
        "Engineered a Java 21 virtual-thread TCP server supporting pipelining, connection caps, and 33/33 passing unit & concurrent stress tests."
      ]
    },
    {
      id: "sign-language-converter",
      title: "Sign Language Converter",
      duration: "60 days",
      category: "AI & CV",
      tech: ["Python", "OpenCV", "TensorFlow", "Keras"],
      summary:
        "Real-time computer vision pipeline translating hand gestures into text using OpenCV and a custom TensorFlow/Keras deep learning model.",
      details:
        "B.Tech capstone project designed to bridge communication gaps by translating hand gestures into text through a custom computer vision pipeline. Leveraged OpenCV for live video acquisition and image preprocessing, and built and trained a deep learning classification model with TensorFlow and Keras to achieve high classification accuracy. Covered the end-to-end development lifecycle, from meticulously curating and labeling a sign-by-sign dataset to optimizing the neural network's ability to recognize complex spatial patterns and hand orientations in real time.",
      highlights: [
        "Built a live video acquisition and image preprocessing pipeline with OpenCV.",
        "Curated and labeled a custom sign-by-sign dataset across gesture classes.",
        "Trained and tuned a TensorFlow/Keras neural network for real-time spatial hand-orientation recognition.",
        "Completed as the B.Tech Computer Science capstone project at KL University."
      ]
    },
    {
      id: "online-bookstore-website",
      title: "Online Bookstore Website",
      duration: "90 days",
      category: "Web",
      tech: ["HTML", "CSS", "JavaScript", "PHP"],
      summary:
        "Full-stack e-commerce platform for buying and selling books with secure user authentication, catalog search, and shopping cart management.",
      details:
        "Developed a comprehensive e-commerce web platform for buying and selling books, aimed at providing users with a seamless and secure online shopping experience. Enables visitors to browse a wide range of books, search for specific titles, authenticate securely, and manage shopping carts efficiently by integrating front-end and server-side web technologies.",
      highlights: [
        "Implemented secure user authentication for account registration and login.",
        "Built structured catalog browsing and title-focused book search functionality.",
        "Engineered shopping cart management flows connecting PHP backend logic with interactive JavaScript."
      ]
    },
    {
      id: "student-information-system",
      title: "Student Information System",
      duration: "120 days",
      category: "Database",
      tech: ["MySQL", "SQL"],
      summary:
        "Centralized MySQL relational database system for managing student records, courses, and grades with efficient administrative SQL queries.",
      details:
        "Developed a Student Information System to efficiently manage student records, courses, and grades, addressing the need for a centralized database in educational institutions. Utilized MySQL for robust data storage and retrieval to keep records accurate and up to date, with SQL queries allowing administrators to access and update academic records seamlessly.",
      highlights: [
        "Designed a centralized MySQL database schema for student profiles, courses, and grades.",
        "Implemented optimized SQL queries for reliable record retrieval, updates, and manipulation.",
        "Improved administrative efficiency and data accuracy for institutional academic record keeping."
      ]
    },
    {
      id: "parking-management-system",
      title: "Parking Management System",
      duration: "60 days",
      category: "UI/UX",
      tech: ["Figma"],
      summary:
        "Mobile application UX prototype in Figma streamlining vehicle parking slot booking, payments, and owner space management.",
      details:
        "Designed the end-to-end user experience (UX) for a mobile application aimed at simplifying vehicle parking. Created a user-friendly interface in Figma to facilitate booking parking slots, support an easy payment flow, and allow parking owners to add and manage their spaces—automating interactions between parking owners and customers.",
      highlights: [
        "Designed intuitive mobile booking flows in Figma for discovering and reserving parking slots.",
        "Mapped a low-friction payment experience for fast driver check-in and checkout.",
        "Created owner-side interfaces to add, configure, and automate parking space availability."
      ]
    }
  ],

  certifications: [
    {
      title: "AWS Certified Cloud Practitioner",
      year: "2024–2025",
      category: "Cloud & Automation"
    },
    {
      title: "Certified Advanced Automation Professional",
      year: "2025",
      category: "Cloud & Automation"
    },
    {
      title: "Learn CCNA 200-301 Network Fundamentals Online",
      year: "2024",
      category: "Networking & Security"
    },
    {
      title: "Network Security",
      year: "2024",
      category: "Networking & Security"
    },
    {
      title: "Basics of Computer Networking",
      year: "2024",
      category: "Networking & Security"
    },
    {
      title: "Introduction to Deep Learning",
      year: "2024",
      category: "AI & Data"
    },
    {
      title: "Introduction to Neural Network",
      year: "2024",
      category: "AI & Data"
    },
    {
      title: "Postman API Fundamentals Student Expert",
      year: "2024",
      category: "Design & Tools"
    },
    {
      title: "JIRA Project Management",
      year: "2024",
      category: "Design & Tools"
    },
    {
      title: "UI/UX for Beginners",
      year: "2024",
      category: "Design & Tools"
    },
    {
      title: "Intro to Graphic Design with Photoshop",
      year: "2024",
      category: "Design & Tools"
    }
  ]
};
