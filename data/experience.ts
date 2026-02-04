export interface Experience {
    id: number;
    company: string,
    position: string,
    duration: string,
    description: string,
    technologies: string[]
}

export const experienceData: Experience[] = [
    {
        id: 1,
        company: "Google Summer Of Code Program",
        position: "Open Source Contributor",
        duration: "May 2025 to August 2025",
        description: "Visualized JSON Schema as an interactive graphical structure to make complex schemas easier to understand for developers. Built as an open-source tool during Google Summer of Code, focusing on clarity, usability, and real-world schema support.",
        technologies: ["TypeScript" , "JSON Schema", "React Flow", "HyperJump", "Tailwind CSS", "Monaco Editor"]
    },
    {
        id: 2,
        company: "JSON Schema",
        position: "Open Source Contributor & Triage Member",
        duration: "Nov2025 to Present",
        description: "Collaborated with global developers and organization members to contribute to the codebase, review pull requests and issues, and help maintain the repository with a focus on production-scale reliability and continuous learning.",
        technologies: ["TypeScript" , "JSON Schema", "Next JS", "Tailwind CSS", "CI/CD", "Git", "Github"]
    },


    {
       id: 3,
       company: "Edunet Foundation - EYGDS",
       position: "Full Stack Developer",
       duration: "Feb 2025 - Mar 2025",
       description: "Completed a virtual internship, receiving mentorship and training from industry experts while contributing to a real-world project under their guidance",
       technologies: ["React", "JavaScript", "Node JS", "Express JS", "MySQL", "BootStrap"]
    },

    {
       id: 4,
       company: "Shell India Market Private Limited - Edunet Foundation",
       position: "Artificial Intelligence Intern",
       duration: "Mar 2025 - April 2025",
       description: "Explored AI technologies, their applications and made a chatbot project under the guidance of industry experts.",
       technologies: ["Python", "Artificial Intelligence", "Machine Learning", "NLP", "Scikit-Learn"]
    }
]