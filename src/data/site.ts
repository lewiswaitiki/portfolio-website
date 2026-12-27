// All the site's content lives in this folder (src/data).
// To change text, projects or services, edit these files -
// the components read from them, so you rarely need to touch the HTML.

export const profile = {
  name: "Lewis Waitiki",
  role: "Python & Odoo Developer",
  location: "Nairobi, Kenya",
  email: "lewiswaitiki9@gmail.com",
  phone: "+254 718 832 651",
  whatsapp: "https://api.whatsapp.com/send?phone=254718832651",
  github: "https://github.com/lewiswaitiki",
  instagram: "https://www.instagram.com/lewis_waitiki/",
  // Add your LinkedIn URL here and it will appear in the contact section
  linkedin: "https://www.linkedin.com/in/lewis-mathenge-b61765315",
  cv: "cv/lewis Resume.pdf",
};

export const about = [
  "I'm a Python developer with a Bachelor's degree in Computer Science from The Catholic University of Eastern Africa. My main focus is Odoo: I develop custom modules, customise existing apps (views, reports and workflows), build integrations with other systems, and implement and configure Odoo for clients.",
  "I also work closely with the people who use what I build, running end-user training so teams are confident with their new system. Alongside Odoo, I build full-stack web applications with Django, Flask, PostgreSQL and JavaScript.",
];

// `icon` must match a name in src/components/Icon.astro
export const services = [
  {
    icon: "cubes",
    title: "Odoo Development",
    text: "Custom Odoo modules, plus customisation of existing apps: views, reports and workflows shaped around how your business works.",
  },
  {
    icon: "teach",
    title: "Implementation & Training",
    text: "Setting up and configuring Odoo for your business, then training your team so they can use it confidently from day one.",
  },
  {
    icon: "plug",
    title: "Integrations & APIs",
    text: "Connecting Odoo and web applications to the other systems and services your business relies on, through clean, reliable APIs.",
  },
  {
    icon: "code",
    title: "Full Stack Web Development",
    text: "Responsive web applications built with Django or Flask, PostgreSQL and JavaScript, from database design to the interface.",
  },
];

// Add a `demo` URL to any project to show a "Live demo" button
export const projects = [
  {
    title: "E-commerce Platform",
    image: "images/ecommerce-pr-img.webp",
    description:
      "A full-featured online store with user accounts, product management, a shopping cart and payment integration.",
    tags: ["Flask", "PostgreSQL", "JavaScript"],
    code: "https://github.com/lewiswaitiki/Ecommerce",
    demo: "",
  },
  {
    title: "Unistay",
    image: "images/unistay-img.webp",
    description:
      "A platform connecting university students with accommodation. Built without a framework, using only the built-in http module.",
    tags: ["http module", "PostgreSQL", "No framework"],
    code: "https://github.com/lewiswaitiki/unistay",
    demo: "",
  },
  {
    title: "Bilal Automarts",
    image: "images/bilal-automarts-img.webp",
    description:
      "A car dealership website with inventory management, customer inquiries and test-drive booking.",
    tags: ["Django", "JavaScript"],
    code: "https://github.com/lewiswaitiki/bilal_automarts",
    demo: "",
  },
];

// Logos are from the devicon set (https://devicon.dev, MIT licence), saved in
// public/icons so the site doesn't depend on another website being up.
// Odoo isn't in devicon, so it uses BrandIcon instead (see TechStack.astro).
export const techStack = [
  { name: "Odoo", icon: "" },
  { name: "Python", icon: "icons/python.svg" },
  { name: "Django", icon: "icons/django.svg" },
  { name: "Flask", icon: "icons/flask.svg" },
  { name: "PostgreSQL", icon: "icons/postgresql.svg" },
  { name: "JavaScript", icon: "icons/javascript.svg" },
  { name: "HTML5", icon: "icons/html5.svg" },
  { name: "CSS3", icon: "icons/css3.svg" },
  { name: "Git", icon: "icons/git.svg" },
  { name: "WordPress", icon: "icons/wordpress.svg" },
];
