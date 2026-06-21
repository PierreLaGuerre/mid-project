const projects = {
  simplify: {
    title: "Simplify",
    category: "UI Design & App Development",
    date: "June 22, 2021",
    dateTime: "2021-06-22",
    image: "images/1.webp",
    imageAlt: "Simplify mobile banking app",
    description:
      "Simplify is a mobile banking concept focused on making everyday financial tasks feel direct and understandable. Circle created a clear interface system, a focused dashboard and reusable components that help customers move through payments with confidence."
  },
  dashcoin: {
    title: "Dashcoin",
    category: "Web Development",
    date: "July 8, 2021",
    dateTime: "2021-07-08",
    image: "images/2.webp",
    imageAlt: "Dashcoin finance dashboard",
    description:
      "Dashcoin brings complex financial data into a focused responsive dashboard. The project combines a flexible component system with clear data hierarchy, helping users understand activity and take action from any device."
  },
  vectorify: {
    title: "Vectorify",
    category: "User Experience Design",
    date: "August 17, 2021",
    dateTime: "2021-08-17",
    image: "images/3.webp",
    imageAlt: "Vectorify brand design system",
    description:
      "Vectorify is a design-system project created to make brand assets easier to discover and reuse. Circle mapped the content architecture, simplified the main workflows and designed an interface that scales across teams."
  }
};

function initNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-nav");

  if (!toggle || !navigation) return;

  const closeNavigation = () => {
    toggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  };

  toggle.addEventListener("click", () => {
    const willOpen = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(willOpen));
    navigation.classList.toggle("is-open", willOpen);
    document.body.classList.toggle("menu-open", willOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNavigation();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNavigation();
      toggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.matchMedia("(min-width: 48rem)").matches) closeNavigation();
  });
}

function showFormStatus(status, message, type) {
  status.textContent = message;
  status.classList.remove("is-error", "is-success");
  status.classList.add(`is-${type}`);
}

function initNewsletterForms() {
  document.querySelectorAll("[data-newsletter-form]").forEach((form) => {
    const email = form.elements.email;
    const status = form.querySelector("[data-form-status]");

    if (!email || !status) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        showFormStatus(status, "Enter a valid email address.", "error");
        email.focus();
        return;
      }

      showFormStatus(status, "Thanks! You are on the list.", "success");
      form.reset();
    });
  });
}

function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const status = form.querySelector("[data-form-status]");
  if (!status) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      showFormStatus(status, "Complete the required fields before submitting.", "error");
      form.querySelector(":invalid")?.focus();
      return;
    }

    showFormStatus(status, "Message validated. This portfolio demo does not send data.", "success");
    form.reset();
  });
}

function initProjectDetail() {
  const detail = document.querySelector("[data-project-detail]");
  if (!detail) return;

  const requestedProject = new URLSearchParams(window.location.search).get("project");
  const project = projects[requestedProject] || projects.simplify;
  const title = detail.querySelector("[data-project-title]");
  const category = detail.querySelector("[data-project-category]");
  const date = detail.querySelector("[data-project-date]");
  const image = detail.querySelector("[data-project-image]");
  const description = detail.querySelector("[data-project-description]");

  if (!title || !category || !date || !image || !description) return;

  title.textContent = project.title;
  category.textContent = project.category;
  date.textContent = project.date;
  date.dateTime = project.dateTime;
  image.src = project.image;
  image.alt = project.imageAlt;
  description.textContent = project.description;
  document.title = `${project.title} | Circle Agency`;
}

initNavigation();
initNewsletterForms();
initContactForm();
initProjectDetail();
