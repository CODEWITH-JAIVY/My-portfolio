export const person = {
  name: "Sanjeet Kumar",
  role: "Software Engineer",
  specialty: "Java & Spring Boot",
  location: "Greater Noida, Uttar Pradesh, India",
  phone: "+91 7261075889",
  hiring: [
    [
      "I design for concurrent requests",
      "I built 30+ booking APIs and used transactions and locking to keep two customers from reserving the same seat.",
      "Try the booking race",
      "#demo",
    ],
    [
      "I think about query cost",
      "For LabourSearching, I narrowed the worker list before checking distances. That kept each nearby search from calculating a distance for every worker.",
      "Explore the worker map",
      "#worker-map",
    ],
    [
      "I connect the API to the interface",
      "I built the React booking flow around Spring Boot APIs. When a seat becomes unavailable, the customer needs a clear answer and a way to pick another seat.",
      "See the request flow",
      "/work/bookmyshow",
    ],
  ],
  email: "sanjeetroy8520@gmail.com",
  linkedin: "https://www.linkedin.com/in/sanjeet-kumar-dev/",
  github: "https://github.com/CODEWITH-JAIVY",
  leetcode: "https://leetcode.com/u/codewithjaivy/",
  interest:
    "I’m looking for software engineering internships and SDE-1 roles, especially in backend systems, databases and distributed systems.",
  headline: "What happens when two people book the same seat?",
  intro:
    "I build Java backends and React interfaces. My projects tackle double bookings, nearby worker searches and the daily work of managing a team.",
  education: [
    "MCA · Lovely Professional University · Pursuing",
    "BCA · Greater Noida Institute of Management · 2023–2026 · CGPA 7.9/10",
  ],
  awards: [
    "GNIM College Hackathon winner",
    "Software Engineer Role Certification · HackerRank · August 2026",
    "Java Certification · Crio.do",
    "Java Certified Associate (OCA) · Accredion.org (listed in my résumé as in association with Oracle)",
  ],
  practice: "70+ GeeksforGeeks problems solved (résumé-reported)",
};
export const projects = [
  {
    slug: "bookmyshow",
    name: "BookMyShow",
    date: "March 2026",
    title: "One seat, two requests",
    stack: "Java · Spring Boot · React · MySQL",
    problem:
      "Two customers can see the same available seat before either purchase finishes.",
    work: "I developed 30+ REST APIs for movie discovery, seat selection, multi-seat booking and cancellation.",
    decision:
      "I used transactions and locking to protect the availability check and booking update. Disabling a button only affects one browser. A second customer can still send a request.",
    flow: [
      "React on Vercel",
      "Axios + CORS",
      "Spring Boot on EC2",
      "Spring Data JPA",
      "MySQL on RDS",
    ],
    outcome:
      "Only one customer can reserve the same seat for a show. The other needs a fresh seat selection.",
    limit:
      "Independent learning project with no affiliation to BookMyShow. The simulation illustrates one seat and leaves the lock type unspecified.",
    repos: ["bookmyshow", "bookmyshow-ui"],
  },
  {
    slug: "labour",
    name: "LabourSearching",
    date: "Started December 2025",
    title: "Finding nearby workers",
    stack: "Java · Spring Boot · MySQL",
    problem:
      "Calculating distance against every worker makes each search depend on the entire directory.",
    work: "I built a location-based hiring flow that connects customers to nearby workers and keeps them updated after dispatch.",
    decision:
      "I narrowed the candidate set before checking distances, avoiding a full-table distance scan. JWT and OAuth2 protect access to the workflow.",
    flow: [
      "Discover candidates",
      "Check distance",
      "Dispatch job",
      "Track status",
    ],
    outcome:
      "Customers can find workers within reach and follow job acceptance.",
    limit:
      "The map uses synthetic coordinates to explain filtering. It does not benchmark the service or specify its search algorithm.",
    repos: ["laboureSearching"],
  },
  {
    slug: "contractor",
    name: "Contractor Jobs Platform",
    date: "November 2026",
    title: "One follow per worker",
    stack: "Spring Security · Docker · AWS",
    problem:
      "Repeated follows can put the same worker on a contractor’s notification list twice.",
    work: "I connected contractor job posts to follower notifications and added attendance, overtime and payment tracking.",
    decision:
      "I prevented duplicate worker–contractor relationships. Spring Security checks access using stateless JWTs, and Google OAuth2 handles sign-in. Docker packages the service for EC2, with MySQL on RDS for storage.",
    flow: ["Follow contractor", "Post job", "Notify followers", "Track work"],
    outcome:
      "Workers can follow new openings and keep a record of work and payments.",
    limit:
      "Payment entries are records only. The platform does not run payroll or transfer funds.",
    repos: ["contractor-jobs-platform"],
  },
  {
    slug: "markt",
    name: "Markt",
    date: "Full-stack commerce",
    title: "Separate shopper and admin access",
    stack: "Spring Boot · JWT · JPA · MySQL",
    problem:
      "Browsing products and changing the catalog require different permissions.",
    work: "I built authentication, product listings, cart management and orders.",
    decision:
      "I used Spring Security and JWT to guard Spring Boot endpoints by role. JPA maps the application’s entities to MySQL.",
    flow: ["Authenticate", "Browse products", "Update cart", "Place order"],
    outcome:
      "Customers can manage their cart and orders while administrative actions stay restricted.",
    limit:
      "The permissions and normalized tables above are illustrative. They show relationships without exposing production data.",
    repos: [],
  },
];
export const skills = [
  [
    "Backend",
    "Project work",
    "Java, Spring Boot, REST, Spring Security, Spring Data JPA, Hibernate, JWT, OAuth2",
    "Maven for builds · Microservices fundamentals",
    "Trace the booking API",
    "/work/bookmyshow",
  ],
  [
    "Frontend",
    "Project work",
    "React.js, HTML, CSS, JavaScript, Axios, responsive interfaces and API integration",
    "Try the empty, loading, success and conflict states in my React demo.",
    "Run the seat component",
    "#demo",
  ],
  [
    "Data and systems",
    "Project work",
    "MySQL, SQL, transactions, concurrency",
    "Fundamentals in multithreading, operating systems, DBMS, OOP, low-level design, design patterns and system design",
    "Explore the data model",
    "/work/markt",
  ],
  [
    "Problem solving",
    "Practice",
    "Java, C++, DSA, time and space complexity",
    "Debugging, testing and code review",
    "Review a race condition",
    "#lab",
  ],
  [
    "Cloud and tools",
    "Tools",
    "AWS EC2, RDS, Docker",
    "Git, GitHub, Postman, IntelliJ IDEA and VS Code",
    "Explore the contractor service",
    "/work/contractor",
  ],
];
export const promptText =
  "Review the supplied Spring Boot booking service. Trace two concurrent requests for seat A7. Identify the transaction boundary and any race condition. Separate evidence from assumptions. Compare two viable fixes and their trade-offs. Propose a minimal patch and an integration test proving that only one booking succeeds. Include a multi-seat rollback test. Ask for missing code before assuming how locking works.";
