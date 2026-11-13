// ---------- DATA ----------
const specializations = [
  "Python Backend Development", "Node.js Backend Development", "MERN Stack Development",
  "REST API Development", "Database Design and Management", "Computer Networking",
  "Linux and Server Administration", "Full Stack Web Application Development"
];

const pythonDetails = [
  {
    title: "Python Frameworks",
    chips: ["Django", "Django REST Framework (DRF)", "Flask", "FastAPI", "NiceGUI (Exploration)"]
  },
  {
    title: "Python Libraries & Tools",
    chips: ["SQLAlchemy", "Peewee ORM", "Pydantic", "PyJWT", "Uvicorn", "Gunicorn",
            "Requests", "Pillow (PIL)", "Pandas", "Jinja2"]
  },
  {
    title: "Python Backend Concepts",
    chips: ["REST API Development", "CRUD Operations", "JWT Authentication",
            "User Authentication & Authorization", "Middleware", "Dependency Injection",
            "File Upload & Management", "Image Processing", "API Docs with Swagger",
            "Database Integration"]
  },
  {
    title: "Python Full Stack Combinations",
    chips: ["React + Django", "React + FastAPI", "React + Flask", "Python Full Stack Development"]
  },
  {
    title: "Python + Databases",
    chips: ["Django ORM", "SQLAlchemy ORM", "Peewee ORM", "MySQL", "PostgreSQL", "SQLite",
            "Database Migrations"]
  },
  {
    title: "Python Deployment",
    chips: ["Gunicorn", "Uvicorn", "Nginx", "Ubuntu Server", "VPS Management",
            "Let's Encrypt / Certbot", "Environment Variables", "CORS Configuration"]
  }
];

const skills = [
  { title: "Programming Languages", chips: ["Python", "JavaScript (ES6+)", "HTML5", "CSS3", "SQL"] },
  { title: "Node.js Backend", chips: ["Express.js", "Node HTTP Module", "npm", "Axios", "JWT", "Cookie Parser",
      "Multer", "Busboy", "CSV Parser", "Mongoose", "Handlebars (HBS)"] },
  { title: "Frontend", chips: ["React.js", "React Hooks", "React Router", "Zustand", "Context API", "Axios",
      "Tailwind CSS", "Material UI", "Bootstrap", "Slick Carousel", "Responsive Design"] },
  { title: "Databases", chips: ["MySQL", "PostgreSQL", "SQLite", "MongoDB", "Database Design",
      "Relationships & Foreign Keys", "Mongoose ODM", "Migrations"] },
  { title: "Computer Networking", chips: ["OSI & TCP/IP", "IPv4/IPv6", "Subnetting", "DNS", "DHCP", "LAN/WAN",
      "Routing & Switching", "HTTP/HTTPS", "SSL/TLS", "TCP/UDP", "Firewall Basics",
      "Cisco Packet Tracer", "Wireshark", "Nmap"] },
  { title: "Linux, Servers & Deployment", chips: ["Linux Fundamentals", "Ubuntu Server", "Kali Linux Basics",
      "Windows Server", "Nginx", "Apache", "PM2", "Docker Basics", "Git & GitHub", "VPS Management",
      "Domain & DNS", "SSL Configuration"] },
  { title: "Full Stack", chips: ["MERN Stack", "Auth Systems", "E-commerce Development", "Admin Dashboards",
      "Payment Gateway Integration", "Cloudinary Image Management", "Email Integration"] },
  { title: "Security Fundamentals", chips: ["JWT Auth", "Password Hashing", "HTTP Security", "CORS",
      "Sessions & Cookies", "Linux Permissions", "Proxy Servers", "Web App Security Basics"] },
  { title: "Dev Tools", chips: ["VS Code", "Git", "GitHub", "Postman", "Swagger / OpenAPI", "MySQL Workbench",
      "phpMyAdmin", "Jupyter Notebook"] }
];

const projects = [
  {
    name: "Django Full Stack E-commerce",
    cat: "Python",
    desc: "Full stack e-commerce web application built with Python and Django.",
    points: ["Django backend with ORM-based database models", "Authentication, cart and order flow", "Deployed on Render"],
    stack: ["Python", "Django", "SQL", "HTML/CSS/JS"],
    live: "https://django-fullstack-ecommerce.onrender.com/"
  },
  {
    name: "NetLibrary",
    cat: "Full Stack",
    desc: "Online library web application deployed on a custom domain.",
    points: ["Full stack architecture with API integration", "Responsive user interface"],
    stack: ["Full Stack", "REST API"],
    live: "https://netlibrary.web-craft.in/"
  },
  {
    name: "Tweet App (Frontend)",
    cat: "Frontend",
    desc: "Twitter-style frontend application deployed on Vercel.",
    points: ["Component-based UI", "Integrates with a backend REST API"],
    stack: ["React.js", "JavaScript", "CSS"],
    live: "https://tweetfrontend.vercel.app/"
  },
  {
    name: "eBook Learning Management Platform",
    cat: "MERN",
    desc: "Full-stack eBook LMS giving users access to digital learning content and educational resources.",
    points: ["Responsive React.js interface", "REST APIs for content delivery & user management", "MongoDB schemas for users and eBooks"],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
    live: "https://ebook.adurox.com"
  },
  {
    name: "E-commerce Platform (MERN)",
    cat: "MERN",
    desc: "Full-stack store with product browsing, cart, orders and secure checkout.",
    points: ["JWT auth with role-based access & protected routes", "REST APIs for products, cart and orders", "Filtering, category navigation, real-time cart"],
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
    live: "https://www.saritaluxe.com/",
    github: "https://github.com/Neeraj-Dhyani/React-Ecommerce"
  },
  {
    name: "Instagram Backend Clone",
    cat: "Node.js",
    desc: "Backend replicating Instagram core features: posts, likes, comments and follows.",
    points: ["RESTful API following MVC principles", "JWT authentication and middleware authorization"],
    stack: ["Node.js", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/Neeraj-Dhyani/Backend-Insta"
  },
  {
    name: "Employee Management System",
    cat: "Node.js",
    desc: "CRUD system for employee records with validation and security.",
    points: ["Scalable endpoints with input sanitization", "Structured error handling & responses"],
    stack: ["Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/Neeraj-Dhyani?tab=repositories"
  },
  {
    name: "Real-Time Satellite Tracker",
    cat: "Frontend",
    desc: "Interactive app visualizing live satellite positions with continuous API updates.",
    points: ["Efficient event handling and DOM manipulation", "Smooth real-time map rendering"],
    stack: ["JavaScript", "Mapping APIs"],
    github: "https://github.com/Neeraj-Dhyani?tab=repositories"
  },
  {
    name: "Recipe Finder",
    cat: "Frontend",
    desc: "Recipe search app with dynamic filtering and real-time data.",
    points: ["External API integration", "State management with React hooks"],
    stack: ["React.js", "Hooks", "External APIs"],
    github: "https://github.com/Neeraj-Dhyani?tab=repositories"
  },
  {
    name: "Weather Application",
    cat: "Frontend",
    desc: "Displays real-time temperature, humidity and weather conditions.",
    points: ["Live UI updates without page reloads"],
    stack: ["JavaScript", "Weather API"],
    github: "https://github.com/Neeraj-Dhyani?tab=repositories"
  }
];

// ---------- RENDER ----------
const chipHTML = (arr, cls = "") => arr.map(c => `<span class="chip ${cls}">${c}</span>`).join("");

document.getElementById("specList").innerHTML = chipHTML(specializations, "py");

document.getElementById("pythonGrid").innerHTML = pythonDetails.map(g => `
  <article class="card python-card">
    <h4>${g.title}</h4>
    <div class="chips" style="margin-top:12px">${chipHTML(g.chips, "py")}</div>
  </article>`).join("");

document.getElementById("skillsGrid").innerHTML = skills.map(g => `
  <article class="card">
    <h4>${g.title}</h4>
    <div class="chips" style="margin-top:12px">${chipHTML(g.chips)}</div>
  </article>`).join("");

const cats = ["All", ...new Set(projects.map(p => p.cat))];
const filtersEl = document.getElementById("filters");
const gridEl = document.getElementById("projectsGrid");

function renderProjects(cat) {
  const list = cat === "All" ? projects : projects.filter(p => p.cat === cat);
  gridEl.innerHTML = list.map(p => `
    <article class="card project">
      <span class="tag">${p.cat}</span>
      <h4>${p.name}</h4>
      <p>${p.desc}</p>
      <ul>${p.points.map(x => `<li>${x}</li>`).join("")}</ul>
      <div class="chips">${chipHTML(p.stack, p.cat === "Python" ? "py" : "")}</div>
      <div class="links">
        ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live Demo ↗</a>` : ""}
        ${p.github ? `<a href="${p.github}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
      </div>
    </article>`).join("");
}

filtersEl.innerHTML = cats.map((c, i) =>
  `<button class="filter-btn ${i === 0 ? "active" : ""}" data-cat="${c}">${c}</button>`).join("");
filtersEl.addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  filtersEl.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderProjects(btn.dataset.cat);
});
renderProjects("All");

// ---------- UI ----------
const menu = document.getElementById("menu");
document.getElementById("menuToggle").addEventListener("click", () => menu.classList.toggle("open"));
menu.addEventListener("click", e => { if (e.target.tagName === "A") menu.classList.remove("open"); });

const root = document.documentElement;
const saved = localStorage.getItem("theme");
if (saved) root.setAttribute("data-theme", saved);
document.getElementById("themeToggle").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// active nav link on scroll
const links = [...menu.querySelectorAll("a")];
const sections = links.map(a => document.querySelector(a.getAttribute("href")));
window.addEventListener("scroll", () => {
  const y = window.scrollY + 90;
  sections.forEach((s, i) => {
    if (s && s.offsetTop <= y && s.offsetTop + s.offsetHeight > y) {
      links.forEach(l => l.classList.remove("active"));
      links[i].classList.add("active");
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
