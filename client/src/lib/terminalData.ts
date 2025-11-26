export const terminalData = {
  name: "Rahul Saini",
  title: "Software Engineer",
  username: "rahulsaini",
  location: "Chandigarh, India",
  phone: "(989) 694-0767",
  email: "rs2261999@gmail.com",
  
  social: {
    linkedin: "https://www.linkedin.com/in/rahulsaini",
    github: "https://github.com/rahulsaini"
  },
  
  bio: `I'm a Backend developer with a passion for building scalable, high-performance systems—from architecting event-driven microservices to integrating AI-powered chatbots and EHR systems. I blend scrappiness with solid engineering principles—my superpower? Relentless curiosity and obsession with shipping solutions that work and scale.`,
  
  skills: {
    techStack: "JavaScript, TypeScript, Node.js, NestJS, React, Next.js, Redux, Python, FastAPI, LangChain, LangGraph, PostgreSQL, MySQL, MongoDB, Docker, Jest, Mocha",
    cloudAndCore: "AWS (SQS, Lambda, ECS), Azure (Service Bus, Functions), Microservices, Design Patterns, System Design"
  },
  
  experience: [
    {
      company: "Velotio Technologies",
      location: "Remote",
      position: "Software Engineer",
      duration: "08/2022 - Present",
      responsibilities: [
        "Led a team to build a scalable integration platform from scratch using Node.js and SQL, incorporating Twilio for SMS communication, and deploying secure messaging queues (MQ) for asynchronous data processing, improving system throughput by 40%.",
        "Designed and implemented a multi-agent architecture using LangChain, LangGraph (ReAct based agents) powered by OpenAI chat models, enabling the system to accurately understand and respond to multi-intent customer queries with contextual handoffs between specialized agents.",
        "Designed generic webhooks to integrate AI-powered chatbots with client products, implemented advanced authentication protocols to secure endpoints, and ensured compliance with industry security standards using modern security technologies.",
        "Enhanced SQL query performance by 10% for large datasets through strategic indexing and efficient join operations, including the use of appropriate composite indexes.",
        "Migrated the backend from a custom WebSocket implementation to Socket.IO, leveraging design patterns and Redis as an adapter to enable room-based private communication between clients and customers, resulting in a 30% improvement in scalability and application performance.",
        "Integrate Epic and Cerner EHR systems to implement appointment booking, rescheduling, confirmation, and cancellation for US patients, enhancing healthcare service capabilities."
      ]
    },
    {
      company: "Hoolime",
      location: "Chandigarh, India",
      position: "Software Engineer (Full Stack)",
      duration: "03/2021 - 07/2022",
      responsibilities: [
        "Built a Node.js and NestJS service to automate UB04 claim generation for the US healthcare system, cutting manual effort by 60% and ensuring HIPAA compliance; designed optimized APIs using MongoDB indexes and aggregations.",
        "Integrated OAuth2.0 flow for QuickBooks invoicing service and created an API endpoint for accessing encrypted documents using Firebase Functions and Storage.",
        "Created an Android application using Kotlin and Jetpack Compose, and built reusable React components, refactored the codebase, and optimized individual components for performance.",
        "Engineered real-time user performance tracking using ReactJS, GraphQL and collaborated with the team to build the static website for Hoolime, ensuring a cohesive and efficient development process.",
        "Implemented unit tests using Jest, achieving 90%+ test coverage."
      ]
    }
  ],
  
  education: [
    {
      institution: "Scaler",
      degree: "Specialized in Software Development & Problem Solving",
      year: "2023"
    },
    {
      institution: "Guru Nanak Institutions",
      degree: "B.Tech in Computer Science",
      grade: "70%",
      year: "2020"
    }
  ],
  
  achievements: [
    "Led team to build scalable integration platform, improving throughput by 40%",
    "Designed multi-agent AI architecture using LangChain and LangGraph with OpenAI",
    "Improved application scalability by 30% through Socket.IO migration",
    "Enhanced SQL query performance by 10% for large datasets",
    "Automated UB04 claim generation, reducing manual effort by 60%",
    "Achieved 90%+ test coverage with Jest unit testing",
    "Integrated Epic and Cerner EHR systems for US healthcare"
  ]
};

export type TerminalData = typeof terminalData;
