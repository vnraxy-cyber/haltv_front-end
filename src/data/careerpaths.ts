export interface CareerPathInfo {
  id: string;
  title: string;
  roles: string[];
}

export const careerPaths: CareerPathInfo[] = [
  { id: "web-development", title: "Web Development", roles: ["Junior Web Developer", "Junior Frontend Developer", "Junior PHP Developer", "Frontend Developer", "Backend Developer (PHP/Laravel)", "Full Stack Developer", "UI/UX Designer", "Web Designer", "DevOps Engineer", "Software Architect", "Tech Lead", "CTO"] },
  { id: "mobile-development", title: "Mobile Development", roles: ["Junior Android Developer", "Junior Mobile Developer", "Mobile App Developer", "Android Developer (Kotlin)", "Flutter / React Native Developer", "iOS Developer (Swift)", "Full Stack Mobile Developer", "Mobile Architect", "Mobile Engineering Lead"] },
  { id: "data-science-analytics", title: "Data Science & Analytics", roles: ["Junior Data Analyst", "Associate Data Analyst", "BI Reporting Analyst", "Data Analyst", "Business Intelligence Analyst", "Business Analyst", "Data Scientist", "Data Engineer", "Machine Learning Engineer", "Analytics Manager"] },
  { id: "data-engineering-big-data", title: "Data Engineering & Big Data", roles: ["Junior Data Engineer", "ETL Developer", "Data Pipeline Developer", "Data Engineer", "Integration Engineer", "Analytics Engineer", "Cloud Data Engineer", "DataOps Engineer", "Data Architect", "Data Engineering Manager"] },
  { id: "ai-engineering", title: "AI Engineering", roles: ["Junior AI Engineer", "AI Application Developer", "AI Automation Specialist", "AI Engineer", "Machine Learning Engineer", "MLOps Engineer", "AI Solutions Lead", "AI Engineering Manager", "AI Product Manager"] },
  { id: "devops-cloud", title: "DevOps & Cloud", roles: ["Junior DevOps Engineer", "Cloud Support Engineer", "Junior System Administrator", "DevOps Engineer", "Cloud Engineer", "Site Reliability Engineer", "DevSecOps Engineer", "Cloud Architect", "Platform Engineering Manager"] },
  { id: "cyber-security", title: "Cyber Security", roles: ["Junior Security Analyst", "SOC Analyst (Tier 1)", "IT Security Staff", "Security Analyst", "Penetration Tester", "Security Engineer", "GRC Analyst", "DFIR Analyst", "Security Architect", "CISO"] },
  { id: "digital-marketing", title: "Digital Marketing", roles: ["Social Media Admin", "Content Creator", "Digital Marketing Staff", "Social Media Specialist", "Ads Specialist", "SEO Specialist", "Marketing Analyst", "E-commerce Specialist", "CRM Specialist", "Digital Marketing Manager", "Marketing Director"] },
  { id: "office-administrasi", title: "Office & Administrasi", roles: ["Staff Administrasi", "Admin Data", "Admin Finance / HR", "Asisten Kantor", "Staff Admin", "Reporting Analyst", "Staff Finance", "Staff Accounting", "HR Generalist", "Executive Assistant", "Office Manager"] },
  { id: "game-development", title: "Game Development", roles: ["Junior Game Developer", "Junior Game Programmer", "Game Tester (QA)", "Gameplay Programmer", "Game Designer", "Mobile Game Developer", "AR/VR Developer", "Technical Artist", "Game Producer", "Studio Head"] },
  { id: "iot-engineering", title: "IoT Engineering", roles: ["Junior IoT Engineer", "IoT Developer", "Junior Embedded Programmer", "IoT Engineer", "Embedded Engineer", "IoT Application Developer", "Edge AI Engineer", "Automation Engineer", "IoT Solutions Architect", "Technical Lead"] },
  { id: "backend-java-software-engineering", title: "Backend Java & Software Engineering", roles: ["Junior Software Engineer", "Junior Java Developer", "Junior Backend Developer", "Backend Developer (Spring Boot)", "Full Stack Java Developer", "Microservices Engineer", "Cloud Backend Engineer", "Software Engineer", "Bridge Engineer", "Software Architect", "CTO"] },
];

export const careerPathsById = Object.fromEntries(careerPaths.map((path) => [path.id, path]));
