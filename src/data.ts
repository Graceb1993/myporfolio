import { Project, SocialLink, Experience, Education, Certification, Skill } from './types';

export const projects: Project[] = [
  {
    title: "FSACI Website",
    description: "Developed a responsive single-page website for First Step Action for Children Initiative, ensuring a user-friendly interface and seamless performance.",
    imageUrl: "https://images.unsplash.com/photo-1517292987719-0369a794ec0f?auto=format&fit=crop&q=80"
  },
  {
    title: "Brain Teaser Game",
    description: "Created an interactive brain teaser game website to demonstrate advanced JavaScript skills and dynamic UI/UX design.",
    imageUrl: "https://images.unsplash.com/photo-1516110833967-0b5716ca1387?auto=format&fit=crop&q=80"
  },
  {
    title: "Fashion Design Tutorial Platform",
    description: "Designed and developed a tutorial platform for R&G Empire, offering comprehensive training resources for aspiring fashion designers.",
    imageUrl: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80"
  },
  {
    title: "R&G Empire Marketplace",
    description: "Engineered an e-commerce platform for R&G Empire, enabling customers to shop online comfortably while optimizing user experience and secure transactions.",
    imageUrl: "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&q=80"
  },
  {
    title: "GIP Foundation Website",
    description: "Contributed to the development of a GoFundMe-style platform dedicated to supporting survivors of child marriage, focusing on responsive design and user-centric layout.",
    imageUrl: "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&q=80"
  }
];

export const socialLinks: SocialLink[] = [
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/grace-benson-41b8aa174?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
    icon: "Linkedin"
  },
  {
    platform: "Twitter",
    url: "https://x.com/pretydeveloper?s=21",
    icon: "Twitter"
  },
  {
    platform: "Facebook",
    url: "https://www.facebook.com/share/15vKU13DzU/?mibextid=LQQJ4d",
    icon: "Facebook"
  },
  {
    platform: "Instagram",
    url: "https://www.instagram.com/bensongrace?igsh=MWt4YmR4bWh0NDk2Ng%3D%3D&utm_source=qr",
    icon: "Instagram"
  },
  {
    platform: "TikTok",
    url: "https://www.tiktok.com/@randgempire?_t=ZM-8u11VKbVLaJ&_r=1",
    icon: "Youtube"
  },
  {
    platform: "YouTube",
    url: "https://youtube.com/@gracebenson-xi1fv?si=ciE2xV5VYO6K59uz",
    icon: "Youtube"
  }
];

export const experiences: Experience[] = [
  {
    title: "Frontend Developer",
    company: "Mentors Innovation Hub",
    period: "January 2025 – Present",
    location: "Yola, Adamawa State",
    responsibilities: [
      "Developed responsive websites and web applications",
      "Created interactive user interfaces",
      "Implemented e-commerce solutions",
      "Led development of multiple client projects"
    ]
  },
  {
    title: "Medical Outreach Officer",
    company: "First Step Action for Children Initiative (FSACI)",
    period: "February 2023 – Present",
    location: "Yola, Adamawa State",
    responsibilities: [
      "Developed workplans and implemented project activities",
      "Participated in Health and Protection sector analyses",
      "Managed a team of 25 project staff and volunteers",
      "Represented FSACI at stakeholder engagements",
      "Collaborated with M&E, finance, and procurement teams"
    ]
  },
  {
    title: "Program Officer",
    company: "First Step Action for Children Initiative",
    period: "January 2024 – Present",
    location: "Yola North, Adamawa State",
    responsibilities: [
      "Trained staff on hygiene promotion and nutrition assessment",
      "Led WASH awareness campaigns",
      "Facilitated nutrition screenings and assessments",
      "Coordinated with local stakeholders",
      "Distributed IEC materials"
    ]
  },
  {
    title: "EORE Specialist (National Consultant)",
    company: "Committed to Good (CTG)",
    period: "April 2022 – June 2022",
    location: "Mubi North and Michika, Adamawa State",
    responsibilities: [
      "Led Explosive Ordnance Risk Education activities",
      "Coordinated community entry meetings",
      "Facilitated training sessions for CSO staff",
      "Conducted field quality assessments",
      "Reached over 8,000 beneficiaries with safety messages"
    ]
  },
  {
    title: "Humanitarian Mine Action Officer",
    company: "Danish Refugee Council (DRC)",
    period: "October 2019 – April 2022",
    location: "Michika, Adamawa State",
    responsibilities: [
      "Identified areas for non-technical surveys",
      "Planned and executed survey tasks",
      "Conducted desk assessments and stakeholder meetings",
      "Led Explosive Ordnance Risk Education sessions"
    ]
  }
];

export const education: Education[] = [
  {
    degree: "B. Tech. in Food Science and Technology",
    institution: "MAUTECH, Yola, Adamawa State",
    period: "2010 – 2017"
  },
  {
    degree: "NABTEB",
    institution: "GDSS FOTTA",
    period: "2003 – 2009"
  },
  {
    degree: "FSLC",
    institution: "Sardauna Memorial Nursery and Primary School",
    period: "1997 – 2003"
  }
];

export const certifications: Certification[] = [
  {
    title: "Frontend Web Development",
    issuer: "Mentors Innovation Hub",
    year: "2025"
  },
  {
    title: "Humanitarian Development and Peace Nexus Practitioners Training",
    issuer: "ActionAid",
    year: "2024"
  },
  {
    title: "Cholera Training on Prevention and Control (WASH Sector)",
    issuer: "WASH Sector",
    year: "2024"
  },
  {
    title: "Prevention of Sexual Exploitation and Abuse",
    issuer: "UNICEF",
    year: "2024"
  },
  {
    title: "Project Management on Climate Change",
    issuer: "Vital Extra Learning & Consultancy",
    year: "2023"
  },
  {
    title: "Safeguarding Essentials",
    issuer: "Humanitarian Leadership Academy",
    year: "2022"
  }
];

export const skills: Skill[] = [
  {
    category: "Web Development & Digital Integration",
    items: [
      "HTML5, CSS3, JavaScript",
      "Responsive Design with Bootstrap and Tailwind CSS",
      "UI/UX Design Principles",
      "CMS Platforms (WordPress, Shopify)",
      "SEO & Performance Optimization"
    ]
  },
  {
    category: "Humanitarian & Community Engagement",
    items: [
      "Project & Program Management",
      "Data Analysis & M&E",
      "Community Mobilization",
      "Training & Mentorship",
      "Stakeholder Engagement"
    ]
  },
  {
    category: "Languages",
    items: [
      "English (Fluent)",
      "Hausa (Fluent)"
    ]
  },
  {
    category: "Additional Skills",
    items: [
      "Microsoft Office Suite",
      "Documentation & Reporting",
      "Strategic Planning",
      "Team Leadership",
      "Cross-cultural Communication"
    ]
  }
];

export const contact = {
  email: "gracebenson89@gmail.com",
  phone: "(+234) 08063302723",
  address: "Behind Maranata Baptist Church Bachure, Yola North, Adamawa State, Nigeria",
  skype: "Grace Benson"
};