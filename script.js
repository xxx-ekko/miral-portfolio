// Dynamic Skill Data
const skillsData = {
  web: [
    { name: "HTML5 / CSS3", level: 95 },
    { name: "JavaScript (ES6+)", level: 90 },
    { name: "React.js", level: 85 },
    { name: "Vue.js 3", level: 80 },
    { name: "TailwindCSS", level: 90 },
    { name: "Vite / Modern Build Tools", level: 80 }
  ],
  mobile: [
    { name: "React Native", level: 85 },
    { name: "Flutter", level: 75 },
    { name: "Expo Ecosystem", level: 80 },
    { name: "Dart", level: 70 },
    { name: "Interface Mobile Native (Basique)", level: 60 },
    { name: "Configuration Gradle / CocoaPods", level: 65 }
  ],
  backend: [
    { name: "Node.js / Express", level: 80 },
    { name: "REST APIs Development", level: 85 },
    { name: "Firebase (Auth, Firestore, Hosting)", level: 80 },
    { name: "PostgreSQL (SQL)", level: 75 },
    { name: "MongoDB (NoSQL)", level: 70 },
    { name: "Sécurité & JWT", level: 75 }
  ],
  tools: [
    { name: "Git & GitHub", level: 85 },
    { name: "Figma (Maquettage UX/UI)", level: 75 },
    { name: "Docker", level: 65 },
    { name: "CI / CD (GitHub Actions)", level: 60 },
    { name: "Ligne de commande (Bash/Zsh)", level: 75 },
    { name: "Méthodes Agiles (Scrum)", level: 80 }
  ]
};

// Detailed Project Data for Modal Injections
const projectsData = {
  ecoride: {
    title: "EcoRide",
    category: "Application Web Fullstack",
    concept: "EcoRide résout la problématique des déplacements quotidiens polluants ou coûteux en proposant un service de covoiturage de proximité. L'outil calcule dynamiquement l'itinéraire optimal pour regrouper plusieurs passagers de la même école ou entreprise et intègre un widget interactif calculant l'équivalent CO₂ économisé.",
    techStack: "React.js, Node.js, Express, MongoDB, Leaflet Maps API (OpenStreetMap), TailwindCSS.",
    challenges: "Gestion de la synchronisation en temps réel des places libres lors de réservations concurrentes de dernière minute, et calcul de l'empreinte carbone selon le type de motorisation saisi.",
    github: "https://github.com/miral-dev/ecoride",
    accentColor: "var(--color-primary-light)"
  },
  fittrack: {
    title: "FitTrack",
    category: "Application Mobile Cross-Platform",
    concept: "Un tracker d'activité physique et de pas journalier connecté. L'application enregistre les pas, calcule la distance et le rythme cardiaque présumé, puis propose une analyse approfondie sous forme de graphiques hebdomadaires dynamiques pour motiver l'utilisateur.",
    techStack: "React Native, Expo SDK, SQLite pour le stockage hors ligne des métriques, react-native-chart-kit pour les statistiques.",
    challenges: "Maintien d'un service d'écoute d'arrière-plan performant pour capter les données du podomètre interne du téléphone sans vider prématurément la batterie de l'appareil (iOS et Android).",
    github: "https://github.com/miral-dev/fittrack",
    accentColor: "var(--color-accent-light)"
  },
  educonnect: {
    title: "EduConnect",
    category: "Espace Numérique de Travail (ENT)",
    concept: "EduConnect simplifie la gestion académique des écoles supérieures. Les enseignants peuvent partager des documents de cours de façon sécurisée, publier des énoncés de devoirs à rendre, corriger en ligne et saisir les notes qui sont immédiatement consultables par les étudiants de L3.",
    techStack: "Vue.js 3 (Composition API), Firebase Authentication, Cloud Firestore (Real-Time Database), CSS3.",
    challenges: "Implémentation d'une structure NoSQL robuste pour isoler de manière infaillible les données sensibles des bulletins scolaires via des règles de sécurité Firestore strictes.",
    github: "https://github.com/miral-dev/educonnect",
    accentColor: "var(--color-primary-light)"
  },
  zenmind: {
    title: "ZenMind",
    category: "Application Mobile Bien-être",
    concept: "ZenMind est une application relaxante dédiée à la méditation et au sommeil réparateur. Elle comprend une bibliothèque sonore personnalisable (mix de pluie, vent, vagues), des minuteurs avec vibration discrète et des cycles d'exercices respiratoires guidés visuellement.",
    techStack: "Flutter, Dart, Provider pour la gestion d'état, audioplayers package.",
    challenges: "Gestion de la superposition multi-pistes et boucle continue sans interruption ('gapless looping') des fichiers audio de bruit blanc pour un flux relaxant continu.",
    github: "https://github.com/miral-dev/zenmind",
    accentColor: "var(--color-accent-light)"
  }
};

// Initialize once the document is loaded
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initMobileMenu();
  initSkillsDashboard();
  initTerminal();
  initProjectFilters();
  initProjectModals();
  initContactForm();
  initScrollspy();
  fallbackScrollAnimations();
});

// 1. Navbar transparent on scroll
function initNavbar() {
  const header = document.getElementById("app-header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("navbar-scrolled");
    } else {
      header.classList.remove("navbar-scrolled");
    }
  });
}

// 2. Mobile Menu Toggle logic
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const overlay = document.getElementById("mobile-nav-overlay");
  const links = document.querySelectorAll(".mobile-nav-link");
  
  const barTop = document.getElementById("bar-top");
  const barMiddle = document.getElementById("bar-middle");
  const barBottom = document.getElementById("bar-bottom");

  function toggleMenu() {
    const isActive = overlay.classList.contains("mobile-nav-active");
    if (isActive) {
      overlay.classList.remove("mobile-nav-active");
      // Animate hamburger back
      barTop.style.transform = "none";
      barMiddle.style.opacity = "1";
      barBottom.style.transform = "none";
    } else {
      overlay.classList.add("mobile-nav-active");
      // Animate hamburger to X
      barTop.style.transform = "translateY(8px) rotate(45deg)";
      barMiddle.style.opacity = "0";
      barBottom.style.transform = "translateY(-8px) rotate(-45deg)";
    }
  }

  toggleBtn.addEventListener("click", toggleMenu);
  
  links.forEach(link => {
    link.addEventListener("click", () => {
      overlay.classList.remove("mobile-nav-active");
      barTop.style.transform = "none";
      barMiddle.style.opacity = "1";
      barBottom.style.transform = "none";
    });
  });
}

// 3. Dynamic Skills Switcher with animations
function initSkillsDashboard() {
  const tabButtons = document.querySelectorAll(".skill-tab-btn");
  const displayContainer = document.getElementById("skills-display-container");

  function displayCategorySkills(category) {
    // Clear current container
    displayContainer.innerHTML = "";
    
    // Retrieve correct skills
    const skills = skillsData[category] || [];
    
    // Build and inject HTML
    skills.forEach((skill, index) => {
      const skillCard = document.createElement("div");
      skillCard.className = "flex flex-col gap-2 p-4 bg-dark/40 rounded-2xl border border-gray-800/50 hover:border-primary/20 transition-all text-left";
      
      skillCard.innerHTML = `
        <div class="flex items-center justify-between text-xs font-semibold">
          <span class="text-white font-mono">${skill.name}</span>
          <span class="text-primary-light font-mono">${skill.level}%</span>
        </div>
        <div class="skill-progress-bar">
          <div class="skill-progress-fill" id="skill-fill-${index}"></div>
        </div>
      `;
      
      displayContainer.appendChild(skillCard);
      
      // Animate fill bar slightly after render
      setTimeout(() => {
        const fillBar = document.getElementById(`skill-fill-${index}`);
        if (fillBar) fillBar.style.width = `${skill.level}%`;
      }, 50 * index); // Stagger animation for sleek feel
    });
  }

  // Bind click handlers to tabs
  tabButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      // Remove active states
      tabButtons.forEach(b => {
        b.classList.remove("border-primary", "text-white");
        b.classList.add("border-transparent", "text-gray-500");
      });
      
      // Set current button active
      e.target.classList.remove("border-transparent", "text-gray-500");
      e.target.classList.add("border-primary", "text-white");
      
      // Load skills
      const category = e.target.getAttribute("data-category");
      displayCategorySkills(category);
    });
  });

  // Load first category (web) by default
  displayCategorySkills("web");
}

// 4. Interactive retro command line terminal console
function initTerminal() {
  const input = document.getElementById("terminal-input");
  const container = document.getElementById("terminal-output-container");
  const terminalBody = document.getElementById("terminal-body");

  // Terminal Quick buttons
  document.getElementById("term-btn-about").addEventListener("click", () => executeCommand("about"));
  document.getElementById("term-btn-skills").addEventListener("click", () => executeCommand("skills"));
  document.getElementById("term-btn-projects").addEventListener("click", () => executeCommand("projects"));
  document.getElementById("term-btn-clear").addEventListener("click", () => executeCommand("clear"));

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const command = input.value.trim();
      executeCommand(command);
      input.value = "";
    }
  });

  // Handle click on terminal body to focus input
  terminalBody.addEventListener("click", () => {
    input.focus();
  });

  function appendOutput(htmlContent, isUserCommand = false) {
    const line = document.createElement("div");
    if (isUserCommand) {
      line.className = "terminal-line flex items-start gap-1.5 font-mono text-sm";
      line.innerHTML = `<span class="text-accent font-semibold select-none">miral@portfolio:~$</span> <span class="text-white">${htmlContent}</span>`;
    } else {
      line.className = "terminal-line font-mono text-xs text-gray-400 leading-relaxed text-left";
      line.innerHTML = htmlContent;
    }
    container.appendChild(line);
    
    // Auto-scroll to bottom of terminal
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function executeCommand(cmd) {
    if (!cmd) return;
    
    // 1. Log command input
    appendOutput(cmd, true);
    
    const parsed = cmd.toLowerCase().trim();
    
    // 2. Parse command output
    setTimeout(() => {
      switch (parsed) {
        case "help":
          appendOutput(`
            <div class="flex flex-col gap-1 pl-2">
              <span class="text-primary-light font-bold">about</span> : Présentation synthétique de mon profil.<br>
              <span class="text-accent-light font-bold">skills</span> : Liste détaillée de mes spécialités de développement.<br>
              <span class="text-secondary-light font-bold">projects</span> : Résumé de mes réalisations web et mobiles principales.<br>
              <span class="text-emerald-400 font-bold">contact</span> : Mes coordonnées complètes pour m'écrire.<br>
              <span class="text-gray-400 font-bold">clear</span> : Effacer tout l'historique de la console.
            </div>
          `);
          break;
        case "about":
          appendOutput(`
            <p class="pl-2">
              Je suis Miral, développeuse fullstack web et mobile en Licence 3 Conception de Logiciels (CDA).<br>
              Je crée des applications hybrides fluides et des architectures backend performantes.<br>
              Recherche activement une opportunité de <span class="text-emerald-400">stage de fin d'études ou d'alternance</span>.
            </p>
          `);
          break;
        case "skills":
          appendOutput(`
            <div class="grid grid-cols-2 gap-2 pl-2">
              <div><span class="text-primary-light">• Web Front :</span> React.js, Vue.js, Tailwind, Vite</div>
              <div><span class="text-accent-light">• Mobile App :</span> React Native, Flutter, Expo, Dart</div>
              <div><span class="text-secondary-light">• Backend & DB :</span> Node.js, Firebase, Postgres, Mongo</div>
              <div><span class="text-gray-400">• Outils & DevOps :</span> Git, Figma, Docker, GitHub Actions</div>
            </div>
          `);
          break;
        case "projects":
          appendOutput(`
            <div class="flex flex-col gap-2 pl-2">
              <div><strong class="text-white">1. EcoRide</strong> - Plateforme web de covoiturage quotidien (React/Node/MongoDB)</div>
              <div><strong class="text-white">2. FitTrack</strong> - App mobile de suivi physique intégrant podomètre (React Native)</div>
              <div><strong class="text-white">3. EduConnect</strong> - ENT sécurisé temps réel pour universités (Vue 3/Firestore)</div>
              <div><strong class="text-white">4. ZenMind</strong> - App de méditation et bruits blancs relaxants (Flutter/Dart)</div>
            </div>
          `);
          break;
        case "contact":
          appendOutput(`
            <p class="pl-2">
              <span class="text-primary-light">Email :</span> miral.dev.contact@gmail.com<br>
              <span class="text-accent-light">GitHub :</span> github.com/miral-dev<br>
              <span class="text-secondary-light">LinkedIn :</span> linkedin.com/in/miral-dev<br>
              <span class="text-emerald-400 font-semibold">Statut :</span> Disponible sous 24h pour échanger !
            </p>
          `);
          break;
        case "clear":
          container.innerHTML = "";
          break;
        case "cv":
          appendOutput(`<span class="text-emerald-400 pl-2">Téléchargement du CV déclenché avec succès ! (Simulé)</span>`);
          window.open('CV_Miral_Dev.pdf', '_blank');
          break;
        case "miral":
          appendOutput(`<span class="text-primary pl-2">Bonjour ! Merci d'explorer mon portfolio. N'hésitez pas à tester le formulaire de contact.</span>`);
          break;
        case "sudo rm -rf":
          appendOutput(`<span class="text-[#ff5f56] pl-2">Erreur système : Permission refusée. Tentative de piratage signalée à la sécurité de Miral ! 🤖</span>`);
          break;
        default:
          appendOutput(`<span class="text-[#ff5f56] pl-2">Commande non reconnue: '${cmd}'. Tapez 'help' pour voir les commandes valides.</span>`);
      }
    }, 100);
  }

  // Expose function globally to bind with form simulation notice
  window.triggerTerminalNotification = function(sender, subject) {
    setTimeout(() => {
      appendOutput(`notify --sender="${sender}" --subject="${subject}"`, true);
      setTimeout(() => {
        appendOutput(`<span class="text-emerald-400 pl-2 font-bold">[CONSOLE INCOMING NOTICE]</span><br><span class="text-gray-300 pl-4">Nouveau message reçu de <strong>${sender}</strong> ! Sujet : "${subject}". Simulation de stockage réussie.</span>`);
      }, 300);
    }, 500);
  };
}

// 5. Grid Projects Filtering logic
function initProjectFilters() {
  const filters = document.querySelectorAll(".project-filter-btn");
  const cards = document.querySelectorAll(".project-card");

  filters.forEach(filterBtn => {
    filterBtn.addEventListener("click", (e) => {
      // Manage active visual state
      filters.forEach(b => {
        b.classList.remove("border-accent", "bg-accent/15", "text-white", "shadow-glow-sm");
        b.classList.add("border-gray-800", "text-gray-400");
      });
      
      e.target.classList.remove("border-gray-800", "text-gray-400");
      e.target.classList.add("border-accent", "bg-accent/15", "text-white", "shadow-glow-sm");
      
      const filterValue = e.target.getAttribute("data-filter");
      
      // Filter project cards in grid
      cards.forEach(card => {
        const category = card.getAttribute("data-category");
        if (filterValue === "all" || category === filterValue) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}

// 6. Detailed Project Modals and Dynamic Overlays
function initProjectModals() {
  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("modal-body-content");
  const closeBtn = document.getElementById("modal-close-btn");
  const triggers = document.querySelectorAll(".project-details-trigger");

  triggers.forEach(btn => {
    btn.addEventListener("click", () => {
      const projectId = btn.getAttribute("data-project-id");
      const data = projectsData[projectId];
      
      if (!data) return;
      
      // Inject Modal content
      modalBody.innerHTML = `
        <div class="flex flex-col gap-2">
          <span class="text-xs font-mono font-bold uppercase tracking-wider" style="color: ${data.accentColor}">${data.category}</span>
          <h3 class="text-3xl font-extrabold text-white">${data.title}</h3>
          <div class="w-12 h-1 rounded-full mt-2" style="background-color: ${data.accentColor}"></div>
        </div>

        <div class="flex flex-col gap-4 mt-2">
          <div class="flex flex-col gap-1">
            <span class="text-[10px] text-gray-500 font-mono uppercase">Concept &amp; Fonctionnalités</span>
            <p class="text-gray-300 text-sm leading-relaxed">${data.concept}</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div class="flex flex-col gap-1">
              <span class="text-[10px] text-gray-500 font-mono uppercase">Technologies Utilisées</span>
              <p class="text-gray-300 text-sm font-semibold">${data.techStack}</p>
            </div>
            
            <div class="flex flex-col gap-1">
              <span class="text-[10px] text-gray-500 font-mono uppercase">Défi Technique Résolu</span>
              <p class="text-gray-300 text-sm">${data.challenges}</p>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-4 mt-6 pt-6 border-t border-gray-800">
          <a href="${data.github}" target="_blank" class="px-6 py-3 rounded-xl text-white font-bold text-sm flex items-center gap-2 transition-all hover:bg-gray-850" style="background-color: ${data.accentColor}; box-shadow: 0 0 15px ${data.accentColor}40">
            <svg class="w-4 h-4 fill-white" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"></path></svg>
            <span>Voir le Code Source</span>
          </a>
          <button id="modal-inner-close" class="px-5 py-3 rounded-xl border border-gray-800 text-gray-400 hover:text-white hover:bg-gray-800 text-sm font-semibold transition-all">
            Fermer
          </button>
        </div>
      `;
      
      // Show modal
      modal.classList.add("modal-active");
      document.body.style.overflow = "hidden"; // Prevent scrolling
      
      // Bind inner close button click
      document.getElementById("modal-inner-close").addEventListener("click", closeModal);
    });
  });

  function closeModal() {
    modal.classList.remove("modal-active");
    document.body.style.overflow = "";
  }

  // Close bindings
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

// 7. Contact Form Simulation and Interaction
function initContactForm() {
  const form = document.getElementById("portfolio-contact-form");
  const successPanel = document.getElementById("contact-success-panel");
  const successNameSpan = document.getElementById("success-user-name");
  
  const submitBtn = document.getElementById("btn-submit-contact");
  const submitIcon = document.getElementById("submit-icon");
  const submitLoader = document.getElementById("submit-loader");
  
  const resetBtn = document.getElementById("btn-success-reset");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Read input values
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !subject || !message) return;

    // Show loading spinner
    submitIcon.classList.add("hidden");
    submitLoader.classList.remove("hidden");
    submitBtn.disabled = true;

    // Simulate network submission delay
    setTimeout(() => {
      // Hide form elements, show success panel
      form.classList.add("hidden");
      successNameSpan.textContent = name;
      successPanel.classList.remove("hidden");
      
      // Stop loader
      submitIcon.classList.remove("hidden");
      submitLoader.classList.add("hidden");
      submitBtn.disabled = false;

      // Trigger terminal connection notice
      if (window.triggerTerminalNotification) {
        window.triggerTerminalNotification(name, subject);
      }
    }, 1200);
  });

  // Handle sending another message reset
  resetBtn.addEventListener("click", () => {
    form.reset();
    successPanel.classList.add("hidden");
    form.classList.remove("hidden");
  });
}

// 8. Navigation Scrollspy to highlight active navbar links
function initScrollspy() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  const observerOptions = {
    root: null,
    rootMargin: "-25% 0px -65% 0px", // Focus on mid-screen sections
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        
        // Remove active class from all
        navLinks.forEach(link => {
          link.classList.remove("active-link");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active-link");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });
}

// 9. Fallback Scroll entry/exit reveals for unsupported browsers
function fallbackScrollAnimations() {
  // Check if browser natively supports CSS Scroll-Driven Timelines
  if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
    
    const elementsToReveal = document.querySelectorAll(
      '.timeline-item, .project-card, #about-bio-card, #about-skills-card, #contact-info-card, #contact-form-container'
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) scale(1)';
            entry.target.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -10% 0px' // Trigger slightly before element is in full view
      }
    );

    elementsToReveal.forEach(el => {
      // Set initial styles for fallback reveal
      el.style.opacity = '0';
      el.style.transform = 'translateY(25px) scale(0.97)';
      revealObserver.observe(el);
    });
  }
}
