import type { Project } from "../types";
import project1 from "../assets/images/project1.png";
import project2 from "../assets/images/project2.png";
import project3 from "../assets/images/project3.png";
import project4 from "../assets/images/project4.png";
import project5 from "../assets/images/project5.png";
import project6 from "../assets/images/project6.png";
import project7 from "../assets/images/project7.png";
import project8 from "../assets/images/project8.png";
import project9 from "../assets/images/project9.png";
import project10 from "../assets/images/project10.png";
import project11 from "../assets/images/project11.png";
// import project6 from "../assets/images/project6.png";

export const projects: Project[] = [
  {
    id: 1,
    title: "My Portfolio",
    description:
      "A personal portfolio website built with React, TypeScript, and Tailwind CSS showcasing my projects and skills.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/uchewisdom/uchewisdom.github.io",
    liveUrl: "https://uchewisdom.github.io",
    image: project1,
    gallery: [project1, project5, project6],
    featured: true,
  },
  {
    id: 2,
    title: "LetsChat – Real-Time Messaging Platform",
    description:
      "A full-stack real-time messaging application built to connect people through private and group conversations. Features include JWT authentication and role-based authorization, email verification, real-time messaging, voice notes, file and image sharing, voice and video calls, and an integrated AI assistant. Built with ASP.NET Core Web API, React, TypeScript, SignalR, and Microsoft SQL Server.",
    techStack: [
      "C#",
      "ASP.NET Core Web API",
      "React",
      "TypeScript",
      "SignalR",
      "Microsoft SQL Server",
      "Entity Framework Core",
      "JWT",
      "Azure",
      "Cloudflare R2",
    ],
    githubUrl: "",
    liveUrl: "https://letschatwebsite.vercel.app/",
    image: project7,
    gallery: [project8, project9, project10, project11],
    featured: true,
  },
  {
    id: 3,
    title: "School Database Management System",
    description:
      "A ProgreSQL relational database that manages departments, lecturers, students, courses, enrollments, results, attendance, fees, and guardians for an academic institution. Built with data integrity constraints, auto-computed grade columns, and reporting views",
    techStack: ["Postgresql"],
    githubUrl: "https://github.com/UcheWisdom/postgresql_school_db",
    liveUrl:
      "https://github.com/UcheWisdom/postgresql_school_db/blob/main/postgresqlfile.sql",
    image: project2,
    featured: true,
  },
  {
    id: 4,
    title: "Academic Management Database System",
    description:
      "A relational database system designed to manage an academic institution's operations, including departments, lecturers, students, courses, enrollments, examination results, attendance, fees, and guardians. Built with T-SQL, featuring primary and foreign key constraints, data integrity rules, computed grade columns, and reporting views for efficient academic data management.",
    techStack: ["T-SQL", "Microsoft SQL Server"],
    githubUrl: "https://github.com/UcheWisdom/tsql_school_db",
    liveUrl:
      "https://github.com/UcheWisdom/tsql_school_db/blob/main/school_t_sql.sql",
    image: project4,
    featured: false,
  },
  {
    id: 5,
    title: "School Database Management System",
    description:
      "A MySQL relational database that manages departments, lecturers, students, courses, enrollments, results, attendance, fees, and guardians for an academic institution. Built with data integrity constraints, auto-computed grade columns, and reporting views",
    techStack: ["MySQL"],
    githubUrl: "https://github.com/UcheWisdom/sql_school_db",
    liveUrl:
      "https://github.com/UcheWisdom/sql_school_db/blob/main/mysqlfile.sql",
    image: project3,
    featured: false,
  },
];
