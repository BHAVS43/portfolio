// PROJECT DATA
const projects = [
    {
        title: "Unfinished",
        tech: "React · Tailwind · Node.js · Express · MongoDB",
        description: "A collaboration platform for students to submit, explore, and complete innovative project ideas.",
        details: `
            <p><strong>Unfinished</strong> is a comprehensive collaboration platform designed specifically for students who want to share, explore, and work together on innovative project ideas.</p>
            
            <p><strong>Key Features:</strong></p>
            <ul>
                <li><strong>Project Submission:</strong> Students can submit their project ideas with detailed descriptions, requirements, and expected outcomes</li>
                <li><strong>Advanced Search:</strong> Powerful search functionality to find projects by technology, category, or keywords</li>
                <li><strong>Social Engagement:</strong> Like and comment system to encourage community interaction</li>
                <li><strong>Trending Section:</strong> Discover the most popular and active projects in the community</li>
                <li><strong>User Profiles:</strong> Track your contributions and connect with other students</li>
            </ul>
            
            <p><strong>Technical Implementation:</strong></p>
            <ul>
                <li>Built with React.js for dynamic and responsive user interface</li>
                <li>Styled using Tailwind CSS for modern, mobile-first design</li>
                <li>Backend powered by Node.js and Express for robust API handling</li>
                <li>MongoDB database for flexible and scalable data storage</li>
                <li>JWT authentication for secure user management</li>
            </ul>
            
            <p>This project showcases full-stack development skills and addresses a real need in the student community for collaborative learning and project completion.</p>
        `
    },
    {
        title: "CircuitFixHub",
        tech: "React · Node.js · MongoDB · AI",
        description: "AI-assisted tool for diagnosing and understanding circuit errors and to debug the eroors.",
        details: `
            <p><strong>CircuitFixHub</strong> is an innovative platform that combines artificial intelligence with community knowledge to help electronics students diagnose and fix circuit errors.</p>
            
            <p><strong>Core Features:</strong></p>
            <ul>
                <li><strong>AI Assistant:</strong> AI Assistant that helps diagnose circuit problems through analyzing image or description.</li>
                <li><strong>Error Database:</strong> Community-driven database of common circuit errors and their solutions</li>
                <li><strong>Visual Diagnostics:</strong> Upload circuit diagrams for analysis and troubleshooting</li>
                <li><strong>Learning Resources:</strong> Curated tutorials and guides for common circuit problems</li>
                <li><strong>Community Forum:</strong> Connect with peers and experienced engineers for advice</li>
            </ul>
            
            <p><strong>Technology Stack:</strong></p>
            <ul>
                <li>React.js frontend with interactive UI components</li>
                <li>Node.js backend for API and chatbot integration</li>
                <li>MongoDB for storing error patterns and solutions</li>
                <li>OpenAI API for intelligent circuit analysis</li>
                <li>Image processing for circuit diagram analysis</li>
            </ul>
            
            <p>This project bridges the gap between theoretical knowledge and practical circuit debugging, making electronics education more accessible and interactive.</p>
        `
    },
    {
        title: "ShopHub – E-commerce Store",
        tech: "React · Tailwind · Node.js · MongoDB",
        badge: "Internship Project",
        description: "Full-featured e-commerce platform with product listing, cart management, and user-friendly interface.",
        details: `
            <p><strong>ShopHub</strong> is a complete e-commerce solution built during my CodeAlpha internship, demonstrating modern web development practices and user experience design.</p>
            
            <p><strong>Features:</strong></p>
            <ul>
                <li><strong>Product Catalog:</strong> Browse products with filtering, sorting, and search capabilities</li>
                <li><strong>Shopping Cart:</strong> Add, remove, and update quantities with real-time price calculations</li>
                <li><strong>User Authentication:</strong> Secure login and registration system</li>
                <li><strong>Order Management:</strong> Track orders from placement to delivery</li>
                <li><strong>Responsive Design:</strong> Seamless experience across all devices</li>
                <li><strong>Admin Dashboard:</strong> Manage products, orders, and customers</li>
            </ul>
            
            <p><strong>Technical Highlights:</strong></p>
            <ul>
                <li>Built with React.js using hooks and context API for state management</li>
                <li>Styled with Tailwind CSS for rapid, utility-first styling</li>
                <li>RESTful API built with Node.js and Express</li>
                <li>MongoDB for flexible product and order data storage</li>
                <li>JWT-based authentication for secure user sessions</li>
                <li>Payment gateway integration ready</li>
            </ul>
            
            <p>This project demonstrates proficiency in full-stack development and understanding of e-commerce business logic.</p>
        `
    },
    {
        title: "TaskFlow – Project Management Tool",
        tech: "React · Node.js · MongoDB",
        badge: "Internship Project",
        description: "Comprehensive project management application for creating, assigning, and tracking tasks.",
        details: `
            <p><strong>TaskFlow</strong> is a powerful project management tool designed to help teams organize work, track progress, and collaborate effectively.</p>
            
            <p><strong>Key Capabilities:</strong></p>
            <ul>
                <li><strong>Task Management:</strong> Create, edit, and delete tasks with detailed descriptions</li>
                <li><strong>Task Assignment:</strong> Assign tasks to team members with priority levels</li>
                <li><strong>Status Tracking:</strong> Move tasks through different stages (To Do, In Progress, Done)</li>
                <li><strong>Team Collaboration:</strong> Comment on tasks and tag team members</li>
                <li><strong>Progress Dashboard:</strong> Visual overview of project completion and team productivity</li>
                <li><strong>Deadline Management:</strong> Set due dates and receive notifications</li>
            </ul>
            
            <p><strong>Technical Architecture:</strong></p>
            <ul>
                <li>React.js with component-based architecture for modularity</li>
                <li>Drag-and-drop functionality for intuitive task movement</li>
                <li>Node.js and Express for scalable backend services</li>
                <li>MongoDB with schema validation for data integrity</li>
                <li>Real-time updates using WebSocket connections</li>
            </ul>
            
            <p>TaskFlow showcases my ability to build productivity tools that solve real business problems with clean, maintainable code.</p>
        `
    },
    {
        title: "TechSurge 2k25 – SmartSort",
        tech: "ML · Image Processing",
        badge: "Hackathon Project",
        description: "Real-time waste classification system using machine learning with creative reuse suggestions.",
        details: `
            <p><strong>SmartSort (EcoSortAI)</strong> is an AI-powered waste classification system developed during the TechSurge 2k25 Hackathon, focusing on environmental sustainability.</p>
            
            <p><strong>Innovation:</strong></p>
            <ul>
                <li><strong>Real-time Classification:</strong> Upload your waste to instantly identify waste categories</li>
                <li><strong>ML Model:</strong> Trained on diverse waste images for accurate classification</li>
                <li><strong>Reuse Suggestions:</strong> Creative ideas for repurposing identified waste items</li>
                <li><strong>Impact Tracking:</strong> See your environmental impact through waste sorting</li>
                <li><strong>Educational Content:</strong> Learn about recycling and sustainable practices</li>
            </ul>
            
            <p><strong>Technology:</strong></p>
            <ul>
                <li>TensorFlow for building and training the classification model</li>
                <li>OpenCV for image preprocessing and enhancement</li>
                <li>Python backend for ML model serving</li>
                <li>Trained on 10,000+ images across multiple waste categories</li>
            </ul>
            
            <p><strong>Impact:</strong></p>
            <p>This project addresses the critical issue of waste management by making recycling accessible and engaging. The creative reuse suggestions help reduce waste while promoting environmental awareness.</p>
            
            <p>The hackathon experience taught me rapid prototyping, teamwork under pressure, and translating ideas into working solutions within tight deadlines.</p>
        `
    },
    {
        title: "Voice-Controlled Book Organizer",
        tech: "Speech Processing · Embedded Concept",
        badge: "College Prototype Project",
        description: "Innovative voice-based system for hands-free book organization and management.",
        details: `
            <p><strong>Voice-Controlled Book Organizer</strong> is an innovative ECE project that combines speech recognition with automated organization systems for library management.</p>
            
            <p><strong>Concept & Features:</strong></p>
            <ul>
                <li><strong>Voice Commands:</strong> Add, search, and organize books using natural language</li>
                <li><strong>Speech Recognition:</strong> Accurate voice-to-text conversion for book titles and authors</li>
                <li><strong>Smart Organization:</strong> Automatically categorize books by genre, author, or date</li>
                <li><strong>Hands-Free Operation:</strong> Perfect for situations where manual input isn't practical</li>
                <li><strong>Quick Retrieval:</strong> Find books instantly through voice search</li>
            </ul>
            
            <p><strong>Technical Components:</strong></p>
            <ul>
                <li>Speech recognition algorithms for command interpretation</li>
                <li>Natural language processing for understanding context</li>
                <li>Database integration for book information storage</li>
                <li>Embedded system design for hardware integration</li>
                <li>User feedback system with audio responses</li>
            </ul>
            
            <p><strong>Applications:</strong></p>
            <ul>
                <li>Personal home libraries for book enthusiasts</li>
                <li>Accessibility tool for visually impaired users</li>
                <li>Smart library systems in educational institutions</li>
                <li>Integration with smart home ecosystems</li>
            </ul>
            
            <p>This project demonstrates the intersection of electronics engineering and software development, creating practical solutions for everyday problems using emerging technologies.</p>
        `
    }
];

// Render projects
const projectsGrid = document.getElementById('projectsGrid');
projects.forEach((project, index) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.innerHTML = `<h3>${project.title}</h3>`;
    card.dataset.index = index;
    card.addEventListener('click', () => openModal(index));
    projectsGrid.appendChild(card);
});

// Modal functionality
const modal = document.getElementById('projectModal');
const modalHeader = document.getElementById('modalHeader');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const modalPrev = document.getElementById('modalPrev');
const modalNext = document.getElementById('modalNext');

let currentProjectIndex = 0;

function openModal(index) {
    currentProjectIndex = index;
    updateModalContent();
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function updateModalContent() {
    const project = projects[currentProjectIndex];
    modalHeader.innerHTML = `
        <h2>${project.title}</h2>
        <p class="modal-tech">${project.tech}</p>
        <span class="modal-badge">${project.badge}</span>
    `;
    modalBody.innerHTML = project.details;
}

function navigateProject(direction) {
    currentProjectIndex = (currentProjectIndex + direction + projects.length) % projects.length;
    updateModalContent();
}

modalClose.addEventListener('click', closeModal);
modalPrev.addEventListener('click', () => navigateProject(-1));
modalNext.addEventListener('click', () => navigateProject(1));

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') navigateProject(-1);
    if (e.key === 'ArrowRight') navigateProject(1);
});

// YEAR
document.getElementById("year").textContent = new Date().getFullYear();

// MOBILE NAV TOGGLE
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// SCROLL PROGRESS INDICATOR
window.addEventListener("scroll", () => {
  const scrollIndicator = document.getElementById("scrollIndicator");
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  scrollIndicator.style.width = scrollPercent + "%";
});

// SCROLL ANIMATION FOR CARDS
const cards = document.querySelectorAll(".project-card, .skill-card");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

cards.forEach(card => {
  observer.observe(card);
});

// SMOOTH SCROLL FOR NAV LINKS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

// ADD ACTIVE STATE TO NAV LINKS ON SCROLL
const sections = document.querySelectorAll(".section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach(item => {
    item.classList.remove("active");
    if (item.getAttribute("href") === `#${current}`) {
      item.classList.add("active");
    }
  });
});