import { links } from "@/config";

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Skills", link: "#skills" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
] as const;


export const gridItems = [
  {
    id: 1,
    title: "Building modern and responsive web applications.",
    description: "About Me",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Open to exciting projects and opportunities.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "React • Next.js • Node.js • MongoDB",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Passionate about clean and user-friendly experiences.",
    description: "Growth Mindset",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Learning, building, and improving every day.",
    description: "Current Focus",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Let's create something impactful.",
    description: "Get In Touch",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
] as const;


export const projects = [
  {
  id: 1,
  title: "Code1Step - Web Development Company",
  des: "A modern, interactive website for Code1Step showcasing web development, design, SEO, and digital solutions.",
  img: "/projects/code1step.webp",
  iconLists: ["/html.svg", "/css.svg", "/js.svg"],
  link: "https://code1step.vercel.app",
  sourceCode:"https://github.com/Ezhil-04/code1step"
},
{
  id: 2,
  title: "DeptHub - Academic Communication & Management Platform",
  des: "A centralized platform connecting students, teachers, and administrators with real-time communication, announcements, internships, complaints, scholarships, academic data management and more.",
  img: "/projects/depthub.webp",
  iconLists: [
    "/html.svg",
    "/css.svg",
    "/js.svg",
    "/php.svg",
    "/mysql.svg",
  ],
  link: "https://youtu.be/PdV6haj-xHk?si=FSq8vWSt_IQYgyHR",
},
{
  id: 3,
  title: "Aasai International Alliance - Corporate Website",
  des: "A modern animated 3D website built for a real client, featuring immersive 3D components, smooth animations, and a polished corporate user experience.",
  img: "/projects/aasai.webp",
  iconLists: [
    "/re.svg",    
    "/js.svg",
    "/tail.svg",
    "/fm.svg",
  ],
  link: "https://aasai-international.vercel.app/",
  sourceCode: "https://github.com/Ezhil-04/aasai-international",
},
{
  id: 4,
  title: "Always-Framed - Photography Studio",
  des: "A modern premium photography studio website featuring immersive Spline 3D animations, elegant interactions, and a dedicated photo gallery.",
  img: "/projects/always-framed.webp",
  iconLists: [
    "/html.svg",
    "/css.svg",
    "/js.svg",
    "/spline.png",
  ],
  link: "https://always-framed.vercel.app/",
  sourceCode: "https://github.com/Ezhil-04/always-framed",
},
]

export const testimonials = [
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
  {
    quote: `Collaborating with ${links.ownerName} was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. ${links.ownerName}'s enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, ${links.ownerName} is the ideal partner.`,
    name: "Michael Johnson",
    title: "Director of AlphaStream Technologies",
  },
] as const;


export const workExperience = [
  {
    id: 1,
    title: "Software Development Intern",
    desc: "Completed a 2-month internship at RAMSOL Private Limited, gaining hands-on experience in React, Next.js, TypeScript, REST APIs, MongoDB, and Electron-based application workflows through real-world development, debugging, and backend integration tasks.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 2,
    title: "Freelance Web Development",
    desc: "Worked with real clients to design and develop responsive, modern websites based on practical business requirements, handling frontend development, UI implementation, deployment, and ongoing improvements while translating client ideas into functional digital experiences.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
{
  id: 3,
  title: "Academic & Personal Projects",
  desc: "Built academic and personal projects using HTML, CSS, JavaScript, PHP, MySQL, and React, progressively strengthening frontend and full-stack development skills while transitioning toward the MERN stack.",
  className: "md:col-span-2",
  thumbnail: "/exp3.svg",
},
] as const;
export const socialMedia = [
  {
    name: "GitHub",
    img: "/git.svg",
    link: "https://github.com/sanidhyy",
  },
  {
    name: "Twitter",
    img: "/twit.svg",
    link: "https://x.com/_sanidhyy",
  },
  {
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/sanidhyy",
  },
] as const;

export const techStack = {
  stack1: ["React.js", "Node.js", "MongoDB"],
  stack2: ["Next.js", "TypeScript"],
} as const;
