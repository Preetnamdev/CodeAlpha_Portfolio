"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-link, .nav-contact");
const sections = document.querySelectorAll("main section[id]");
const yearElement = document.querySelector("#current-year");

yearElement.textContent = String(new Date().getFullYear());

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isExpanded);
});
navItems.forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      document.querySelectorAll(".nav-link").forEach((link) => link.classList.toggle("active", link === activeLink));
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
}

const projectDetails = {
  "blood-donor": { title: "Smart Blood Donation & Donor Prediction System", description: "An AI-based healthcare project designed to connect blood donors with people in need and help predict donor availability. I built a responsive interface for donor search and clear access to key information.", skills: ["HTML", "CSS", "JavaScript", "Responsive UI", "AI-based concept"] },
  "medicine-reminder": { title: "Medicine Reminder", description: "A web application for scheduling and tracking medicines, with a login page and a simple, accessible reminder flow.", skills: ["HTML", "CSS", "JavaScript", "Login UI", "Form validation"] },
  gallery: { title: "Responsive Image Gallery", description: "A responsive image gallery built as a CodeAlpha project, with a clean grid layout and interactive image viewing.", skills: ["HTML", "CSS Grid", "Responsive design", "JavaScript"] },
  calculator: { title: "Interactive Calculator", description: "A functional calculator for core arithmetic, built with a clean interface and JavaScript input and calculation logic.", skills: ["HTML", "CSS", "JavaScript", "DOM manipulation"] }
};

const projectDialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogSkills = document.querySelector("#dialog-skills");
const dialogClose = document.querySelector(".dialog-close");
let lastFocusedElement = null;

function closeProjectDialog() {
  projectDialog.hidden = true;
  document.body.classList.remove("dialog-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projectDetails[button.dataset.project];
    if (!project) return;
    lastFocusedElement = button;
    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description;
    dialogSkills.replaceChildren(...project.skills.map((skill) => {
      const tag = document.createElement("span");
      tag.textContent = skill;
      return tag;
    }));
    projectDialog.hidden = false;
    document.body.classList.add("dialog-open");
    dialogClose.focus();
  });
});
dialogClose.addEventListener("click", closeProjectDialog);
projectDialog.addEventListener("click", (event) => {
  if (event.target.hasAttribute("data-close-dialog")) closeProjectDialog();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !projectDialog.hidden) closeProjectDialog();
});

