// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import redisLogo from './assets/tech_logo/redis.png';
import kafkaLogo from './assets/tech_logo/kafka.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';
import ansibleLogo from './assets/tech_logo/ansible.png';
import dockerLogo from './assets/tech_logo/docker.png';
import kubernetesLogo from './assets/tech_logo/kubernetes.png';
import awsLogo from './assets/tech_logo/aws.png';
import datadogLogo from './assets/tech_logo/datadog.png';

// Experience Section Logo's
import webverseLogo from './assets/company_logo/webverse_logo.png';
// import agcLogo from './assets/company_logo/agc_logo.png';
import siemensLogo from './assets/company_logo/siemens_logo.png';
import newtonschoolLogo from './assets/company_logo/xero_logo.png';

// Education Section Logo's
import glaLogo from './assets/education_logo/gla_logo.png';
import pictLogo from './assets/education_logo/pict.png';
import bsaLogo from './assets/education_logo/bsa_logo.png';
import hscLogo from './assets/education_logo/hsc_logo.png';
import vpsLogo from './assets/education_logo/vps_logo.png';

// Project Section Logo's
//import githubdetLogo from './assets/work_logo/github_det.png';
import githubdetLogo from './assets/work_logo/github_profile_detect.png';
// import csprepLogo from './assets/work_logo/cs_prep.png';
import csprepLogo from './assets/work_logo/mealmate.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
// import webverLogo from './assets/work_logo/web_dig.png';
import webverLogo from './assets/work_logo/hotel_booking_marketplace.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      // { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      // { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      // { name: 'GSAP', logo: gsapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'Kafka', logo: kafkaLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Redis', logo: redisLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      // { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      // { name: 'C-Sharp', logo: csharpLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Ansible', logo: ansibleLogo },
      { name: 'Docker', logo: dockerLogo },
      { name: 'Kubernetes', logo: kubernetesLogo },
      { name: 'AWS', logo: awsLogo },
      { name: 'Datadog', logo: datadogLogo },
      // { name: 'Compass', logo: mcLogo },
      // { name: 'Vercel', logo: vercelLogo },
      // { name: 'Netlify', logo: netlifyLogo },
      // { name: 'Figma', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: siemensLogo,
      role: "Associate Software Engineer",
      company: "Siemens Digital Industries Software",
      date: "June 2023 - Present",
      desc: "Developed full-stack solutions for Teamcenter using Java Spring Boot, React, and MySQL—enhancing UI, implementing scalable server-side APIs, resolving critical defects, and improving deployment stability and resource visibility through robust dashboards, CI/CD, and deployment solutions.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "Spring Boot",
        "Node JS",
        "Redux",
      ],
    },
    {
      id: 1,
      img: siemensLogo,
      role: "Software Intern",
      company: "Siemens Digital Industries Software",
      date: "Jan 2023 - June 2023",
      desc: "Contributed to innovative projects as a Fullstack developer, Implemented UI enhancements using React and written framework in Java to upgrade PLM dashboards for tracking ATDD test case status by release and baseline, accelerating QA verification by 25%, while maintaining and improving code quality through SonarQube, leading to a 40% reduction in critical code smells.",
      skills: [
        "ReactJS",
        "Redux",
        "JavaScript",
        "Java",
      ],
    },
    {
      id: 2,
      img: newtonschoolLogo,
      role: "Frontend Intern",
      company: "Xero Technologies",
      date: "February 2021 - April 2021",
      desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using React JS, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes, user-friendly web pages.",
      skills: [
        "React JS",
        "Bootstrap",
        "Material UI",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: pictLogo,
      school: "Pune Institute Of Computer Technology, (PICT)",
      date: "Sept 2019 - July 2023",
      grade: "9.23 CGPA",
      desc: "During my B.E. at PICT, I developed a strong foundation in electronics and software systems through coursework in Object-Oriented Programming with Java, Data Science, DBMS, Operating Systems, and more. I applied theoretical knowledge to practical problems, culminating in several impactful projects. Notably, I secured 2nd prize at Impetus and Concepts (InC'22), a prestigious inter-college project competition, for an innovative project that bridged electronics and computing.",
      degree: "Electronics and Telecommunication - BE",
    },
    {
      id: 1,
      img: hscLogo,
      school: "Smt. Ushabai Deshmukh Junior College, Achalpur",
      date: "Jun 2017 - Jun 2019",
      grade: "88.92%",
      desc: "Completed HSC with a focus on Physics, Chemistry, and Mathematics, along with Electronics and Telecommunication as an elective. Gained foundational knowledge in analytical problem-solving and logical reasoning, which laid the groundwork for my further studies in technology and engineering.",
      degree: "Higher Secondary Education (HSC) - PCM 12th",
    },
    {
      id: 2,
      img: hscLogo,
      school: "City High School, Achalpur",
      date: "May 2017",
      grade: "95.60%",
      desc: "Successfully completed SSC with a strong academic performance, building a solid base in core subjects such as Mathematics and Science, and developing early interest in technology and problem-solving.",
      degree: "Secondary School Certificate (SSC) - 10th",
    },
    // {
    //   id: 3,
    //   img: vpsLogo,
    //   school: "Vatsalya Public School Govardhan, Mathura",
    //   date: "Apr 2015 - March 2016",
    //   grade: "87.5%",
    //   desc: "I completed my class 10 education from Vatsalya Public School, Govardhan, under the CBSE board, where I studied Science with Computer.",
    //   degree: "CBSE(X), Science with Computer Application",
    // },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "GitHub Profile Detector",
      description:
        "A powerful and user-friendly React.js application designed to uncover and showcase detailed GitHub profile information. Simply enter a GitHub username, and the app fetches comprehensive data, including profile stats, repositories, followers, and contributions. The intuitive interface ensures a seamless experience, making it a must-visit tool for developers and recruiters.",
      image: githubdetLogo,
      tags: ["HTML", "CSS", "JavaScript", "React JS", "API"],
      github: "https://github.com/Vaidehizade/Github-Profile-detector",
      webapp: "https://githubprofiledetective.netlify.app/",
    },
    {
      id: 1,
      title: "MealMate",
      description:
        "A full-stack responsive food ordering app using Spring Boot, MySQL, and React.js with Material UI. Developed a comprehensive admin dashboard for managing products, users, and analytics. Integrated Stripe for secure payments and optimized UX for both desktop and mobile.",
      image: csprepLogo,
      tags: ["React JS", "SpringBoot", "MySQL", "MaterialUI", "RESTful API", "Stripe", "Tailwind CSS"],
      github: "https://github.com/Vaidehizade/Mealmate/tree/master/Online-Food-Ordering",
      webapp: "https://app.netlify.com/teams/vaidehizade206/projects",
    },
    {
      id: 2,
      title: "Movie Recommendation App",
      description:
        "A React-based web application that provides movie recommendations based on different criteria, such as genres, user preferences, and popular trends. The intuitive design and smooth experience make it a go-to app for movie enthusiasts.",
      image: movierecLogo,
      tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Vaidehizade/Movie-Recommendation-Site",
      webapp: "https://movie-recommendation-app-jet.vercel.app/",
    },
    {
      id: 3,
      title: "Payment Integration Project",
      description:
        "Corporate Payment Workflow Engine is a Spring Boot-based application that facilitates a multi-level approval process for corporate payments, involving roles like EMPLOYEE, MANAGER, and FINANCE. It supports secure authentication, audit logging, and real-time notifications through email/SMS, with optional frontend via Thymeleaf or React.",
      image: npmLogo,
      tags: ["React JS", "Node.js", "Payment"],
      github: "https://github.com/Vaidehizade/PaymentIntegrationPR",
      webapp: "https://www.npmjs.com/package/cmtk-email-validator",
    },
    {
      id: 4,
      title: "Employee Management Tool",
      description:
        "Employee Management Tool is a Spring Boot-based CRUD application that allows users to create, read, update, and delete employee records stored in a relational database like PostgreSQL. It includes RESTful APIs for managing employee data and can be integrated with a frontend using Thymeleaf or React for a complete user interface.",
      image: taskremLogo,
      tags: ["ReactJs", "RESTFUL API", "Spring Boot"],
      github: "https://github.com/Vaidehizade/EmployeeManagementTool",
      webapp: "https://app.netlify.com/teams/vaidehizade206/projects",
    },
    {
      id: 5,
      title: "Hotel Booking Marketplace",
      description:
        "The official website for Webverse Digital, a creative digital marketing agency. Built using HTML, CSS, and JavaScript, it features visually appealing animations and a clean design to showcase the agency's services.",
      image: webverLogo,
      tags: ["ReactJS", "Node.js", "Express", "MongoDB"],
      github: "https://github.com/Vaidehizade/Hotel_Booking_Marketplace",
      webapp: "https://app.netlify.com/teams/vaidehizade206/projects",
    },
    // {
    //   id: 6,
    //   title: "Coding Master",
    //   description:
    //     "An ed-tech platform where users can access tech and coding-related blogs, notes, interview questions, e-books, and premium content with payment integration. Built with full-stack technologies for a seamless learning experience.",
    //   image: cmLogo,
    //   tags: ["React JS", "Node.js", "MongoDB", "Express", "Payment Integration"],
    //   github: "https://codingmasterweb.in/",
    //   webapp: "https://codingmasterweb.in/",
    // },
    // {
    //   id: 7,
    //   title: "Image Search App",
    //   description:
    //     "A React.js-based image search application that allows users to search and download high-quality images from the web. Built using external APIs to ensure a vast library of results for various queries.",
    //   image: imagesearchLogo,
    //   tags: ["React JS", "API", "Search Feature", "CSS", "Javascript"],
    //   github: "https://github.com/codingmastr/Image-Search-App",
    //   webapp: "https://imagsearch.netlify.app/",
    // },
    // {
    //   id: 8,
    //   title: "Image Background Remover",
    //   description:
    //     "An efficient background removal app built with React.js and API integration. Users can upload any image, remove the background, and download the transparent version for further use.",
    //   image: removebgLogo,
    //   tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
    //   github: "https://github.com/codingmastr/Image-Background-Remover",
    //   webapp: "https://removeyourbg.netlify.app/",
    // },
  ];  