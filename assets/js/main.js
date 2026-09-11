const PROJECTS = [
  {
    id: "whatsapp",
    file: "whatsapp-plugin.php",
    title: "WhatsApp Marketing Plugin",
    eyebrow: "Geek Web Solution · client project",
    text: "Built at Geek Web Solution for a client: a custom WordPress plugin for Twilio WhatsApp broadcast campaigns. It syncs approved templates, maps Ninja Forms fields to template variables, and keeps a full delivery log.",
    image: "assets/images/whatsapp-marketing.png",
    tags: ["PHP 8", "WordPress", "Twilio", "Ninja Forms", "OOP", "WP Cron"],
    points: [
      "Bulk broadcasts for plain-text testing and approved-template production messages",
      "Automatic recipients from Ninja Forms, batch sending, retries, and E.164 phone normalization",
      "Secure admin UI with AJAX, nonces, capability checks, and WordPress Coding Standards",
      "Twilio API usage cached with WordPress transients"
    ]
  },
  {
    id: "roxberry",
    file: "roxberry-loyalty.php",
    title: "Roxberry Loyalty Automation",
    eyebrow: "Crisp POS → Sheets → GHL",
    text: "Daily loyalty automation for Roxberry Juice. Customer purchase data is pulled from Crisp POS, matched, then pushed into Google Sheets and Go High Level so campaigns run without a manual list.",
    image: "assets/images/roxberry-juice.png",
    tags: ["Core PHP", "Crisp POS", "Go High Level", "Google Sheets", "Cron"],
    points: [
      "Reads four store locations and each day's order details: name, phone, email, and order info",
      "Updates existing GHL contacts or logs new loyalty rows in Google Sheets",
      "Midnight cron compiles crisp_records.json; a 5-minute cron pushes records into GHL and Sheets"
    ]
  },
  {
    id: "k9",
    file: "rocky-k9-agent.php",
    title: "Rocky Mountain K9 Voice Agent",
    eyebrow: "Vapi AI + Gingr",
    text: "Backend for a Vapi AI calling agent that answers pet-appointment questions and finds open booking times, even though Gingr has no lookup-by-name or available-dates API.",
    image: "assets/images/rockymountaink9.png",
    tags: ["Vapi AI", "PHP", "Webhooks", "Custom DB"],
    points: [
      "Collects caller and pet names, then returns appointment status, upcoming visits, and open dates",
      "Keeps a custom owner/pet ID database in sync through a Gingr webhook",
      "Finds open slots by subtracting booked appointments; booking requests are flagged for the team"
    ]
  },
  {
    id: "solar",
    file: "spring-solar-sync.php",
    title: "Spring Solar 2-Way Sync",
    eyebrow: "Monday.com ↔ Podio",
    text: "A two-way integration that keeps solar project data aligned across Monday.com and Podio, then files assets into Dropbox and logs every project in Google Sheets.",
    image: "assets/images/spring-solar.png",
    tags: ["Monday.com", "Podio", "Dropbox", "Google Sheets", "Webhooks"],
    points: [
      "A Monday webhook creates the Podio project and a matching Google Sheet row",
      "Related files go to Dropbox; engineer-commented plan PDFs land in the same folder",
      "Google Calendar events and Photos albums were scoped as the next automation phase"
    ]
  },
  {
    id: "clients",
    file: "client-wordpress.md",
    title: "Client Sites & Plugins",
    eyebrow: "Production WordPress work",
    text: "Custom themes, WooCommerce, ACF, and Kadence builds for live clients, plus contributions to Geek Web Solution company plugins.",
    image: "",
    cover: "WP / Clients",
    tags: ["WordPress", "WooCommerce", "ACF", "Kadence"],
    points: [
      "somethingaboutrocks.com — custom theming, WooCommerce, and ACF",
      "clubfootsolutions.org — custom theme, WooCommerce, and ACF",
      "aplusgaragedoor.com — Kadence and ACF",
      `Contributed to company plugins including <a href="https://github.com/geekwebsolution/woo-donations" target="_blank" rel="noreferrer">woo-donations</a>, <a href="https://github.com/geekwebsolution/password-protected-woo-store" target="_blank" rel="noreferrer">password-protected-woo-store</a>, and <a href="https://github.com/geekwebsolution/email-verification-for-contact-form-7" target="_blank" rel="noreferrer">email-verification-for-contact-form-7</a>`
    ]
  }
];

const TECH = ["PHP 8", "WordPress", "WooCommerce", "ACF", "JavaScript", "MySQL", "Twilio", "GHL", "Vapi AI", "REST API", "Composer", "Cron", "Kadence", "Elementor", "AJAX", "Git", "WPCS", "Podio"];

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

document.getElementById("siteHeader").classList.toggle("is-scrolled", window.scrollY > 8);
window.addEventListener("scroll", () => {
  document.getElementById("siteHeader").classList.toggle("is-scrolled", window.scrollY > 8);
}, { passive: true });

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const setMenuOpen = (open) => {
  mobileNav.toggleAttribute("hidden", !open);
  menuToggle.setAttribute("aria-expanded", String(open));
  document.body.style.overflow = open || !modal.hidden ? "hidden" : "";
};
menuToggle.addEventListener("click", () => {
  setMenuOpen(mobileNav.hasAttribute("hidden"));
});
mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

const revealEls = document.querySelectorAll(".reveal");
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("show");
  });
}, { threshold: 0.16 });
revealEls.forEach((el) => revealObs.observe(el));

function initStars() {
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");
  let stars = [];
  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = Array.from({ length: 80 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.2,
      a: Math.random()
    }));
  };
  const draw = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((star) => {
      star.a += 0.01;
      ctx.globalAlpha = 0.35 + Math.sin(star.a) * 0.35;
      ctx.fillStyle = "#c7d2fe";
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  resize();
  window.addEventListener("resize", resize);
  draw();
}

function initFolder() {
  const folder = document.getElementById("workFolder");
  const filesWrap = document.getElementById("projectFiles");
  const hint = document.getElementById("folderHint");
  const stage = document.getElementById("folderStage");
  let dropped = false;
  let opened = false;

  PROJECTS.forEach((project, index) => {
    const button = document.createElement("button");
    button.className = "project-file";
    button.type = "button";
    button.innerHTML = `
      ${project.image ? `<img src="${project.image}" alt="${project.title} diagram" />` : `<div class="file-cover">${project.cover}</div>`}
      <strong>${project.title}</strong>
      <small>${project.file}</small>
    `;
    button.style.transitionDelay = `${0.08 * index}s`;
    button.addEventListener("click", () => openProject(project));
    filesWrap.appendChild(button);
  });

  const placeFiles = () => {
    const files = [...filesWrap.children];
    const mobile = window.matchMedia("(max-width: 980px)").matches;
    files.forEach((file, index) => {
      if (mobile || !opened) {
        file.style.transform = mobile && opened ? "none" : "translate(-50%, -20px) scale(0.4)";
        return;
      }
      const t = files.length === 1 ? 0.5 : index / (files.length - 1);
      const angle = Math.PI - t * Math.PI;
      const x = Math.cos(angle) * 340;
      const y = -Math.sin(angle) * 210 - 40;
      file.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(1)`;
    });
  };

  const dropFolder = () => {
    if (dropped) return;
    dropped = true;
    folder.classList.add("is-dropped");
    hint.textContent = "Click the folder to open it";
    folder.addEventListener("animationend", () => {
      folder.classList.add("is-landed", "is-glowing");
    }, { once: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      folder.classList.add("is-landed", "is-glowing");
    }
  };

  const openFolder = () => {
    if (!dropped) dropFolder();
    opened = !opened;
    folder.classList.toggle("is-open", opened);
    folder.setAttribute("aria-expanded", String(opened));
    filesWrap.classList.toggle("is-open", opened);
    filesWrap.setAttribute("aria-hidden", String(!opened));
    hint.textContent = opened ? "Pick a file, then click the diagram to enlarge it" : "Click the folder to open it";
    const label = folder.querySelector(".folder-front small");
    if (label) label.textContent = opened ? "Open · pick a file" : "5 case files";
    placeFiles();
  };

  const dropObs = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) dropFolder();
  }, { threshold: 0.35 });
  dropObs.observe(stage);

  folder.addEventListener("click", openFolder);
  window.addEventListener("resize", placeFiles);
}

const modal = document.getElementById("projectModal");
const lightbox = document.getElementById("lightbox");

function openProject(project) {
  document.getElementById("projectEyebrow").textContent = project.eyebrow;
  document.getElementById("projectTitle").textContent = project.title;
  document.getElementById("projectText").textContent = project.text;
  const imageButton = document.getElementById("openLightbox");
  const projectImage = document.getElementById("projectImage");
  if (project.image) {
    imageButton.hidden = false;
    projectImage.src = project.image;
    projectImage.alt = `${project.title} architecture diagram`;
    document.getElementById("lightboxImage").src = project.image;
    document.getElementById("lightboxImage").alt = `${project.title} architecture diagram`;
  } else {
    imageButton.hidden = true;
  }
  document.getElementById("projectTags").innerHTML = project.tags.map((tag) => `<span>${tag}</span>`).join("");
  document.getElementById("projectPoints").innerHTML = project.points.map((point) => `<li>${point}</li>`).join("");
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProject() {
  modal.hidden = true;
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("closeProject").addEventListener("click", closeProject);
document.getElementById("openLightbox").addEventListener("click", () => { lightbox.hidden = false; });
document.getElementById("closeLightbox").addEventListener("click", () => { lightbox.hidden = true; });
modal.addEventListener("click", (event) => { if (event.target === modal) closeProject(); });
lightbox.addEventListener("click", (event) => { if (event.target === lightbox) lightbox.hidden = true; });
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!lightbox.hidden) lightbox.hidden = true;
  else if (!modal.hidden) closeProject();
});

function initSkillParticles() {
  const canvas = document.getElementById("skillParticles");
  const wrap = canvas.parentElement;
  const ctx = canvas.getContext("2d");
  const chips = [...document.querySelectorAll(".chips span")];
  let particles = [];

  const resize = () => {
    canvas.width = wrap.clientWidth;
    canvas.height = wrap.clientHeight;
  };

  const spawn = (x, y) => {
    particles.push({
      x, y,
      vx: (Math.random() - 0.5) * 0.8,
      vy: -Math.random() * 1.2 - 0.2,
      life: 1,
      hue: Math.random() > 0.5 ? 262 : 188
    });
  };

  chips.forEach((chip) => {
    chip.addEventListener("mouseenter", () => {
      chip.classList.add("is-hot");
      const rect = chip.getBoundingClientRect();
      const wrapRect = wrap.getBoundingClientRect();
      for (let i = 0; i < 10; i += 1) {
        spawn(rect.left - wrapRect.left + rect.width / 2, rect.top - wrapRect.top);
      }
    });
    chip.addEventListener("mouseleave", () => chip.classList.remove("is-hot"));
  });

  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles = particles.filter((p) => p.life > 0);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.016;
      ctx.globalAlpha = p.life;
      ctx.fillStyle = `hsl(${p.hue} 90% 65%)`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(tick);
  };

  resize();
  window.addEventListener("resize", resize);
  tick();
}

function initSphere() {
  const sphere = document.getElementById("techSphere");
  const points = TECH.map((label, index) => {
    const tag = document.createElement("span");
    tag.className = "tech-tag";
    tag.textContent = label;
    sphere.appendChild(tag);
    const phi = Math.acos(-1 + (2 * index) / TECH.length);
    const theta = Math.sqrt(TECH.length * Math.PI) * phi;
    return {
      el: tag,
      x: Math.cos(theta) * Math.sin(phi),
      y: Math.sin(theta) * Math.sin(phi),
      z: Math.cos(phi)
    };
  });

  let rotX = -0.2;
  let rotY = 0.4;
  let targetX = rotX;
  let targetY = rotY;
  const radius = 150;

  const tiltFromPoint = (clientX, clientY) => {
    const rect = sphere.getBoundingClientRect();
    targetY = ((clientX - rect.left) / rect.width - 0.5) * 1.6;
    targetX = ((clientY - rect.top) / rect.height - 0.5) * -1.2;
  };
  sphere.parentElement.addEventListener("mousemove", (event) => tiltFromPoint(event.clientX, event.clientY));
  sphere.parentElement.addEventListener("touchmove", (event) => {
    const touch = event.touches[0];
    if (touch) tiltFromPoint(touch.clientX, touch.clientY);
  }, { passive: true });

  const frame = () => {
    rotX += (targetX - rotX) * 0.04;
    rotY += (targetY - rotY) * 0.04;
    targetY += 0.004;
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);

    points.forEach((point) => {
      let { x, y, z } = point;
      let y1 = y * cosX - z * sinX;
      let z1 = y * sinX + z * cosX;
      let x2 = x * cosY + z1 * sinY;
      let z2 = -x * sinY + z1 * cosY;
      const scale = (z2 + 2) / 3;
      point.el.style.transform = `translate(-50%, -50%) translate3d(${x2 * radius}px, ${y1 * radius}px, ${z2 * radius}px) scale(${scale})`;
      point.el.style.opacity = String(0.28 + scale * 0.72);
      point.el.style.zIndex = String(Math.round((z2 + 2) * 100));
    });
    requestAnimationFrame(frame);
  };
  frame();
}

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const subject = encodeURIComponent(form.subject.value || "Portfolio contact");
  const message = encodeURIComponent(`${form.message.value}\n\nFrom: ${form.name.value} <${form.email.value}>`);
  window.location.href = `mailto:malvitushar2@gmail.com?subject=${subject}&body=${message}`;
});

initStars();
initFolder();
initSkillParticles();
initSphere();
