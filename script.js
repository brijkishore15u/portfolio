document.addEventListener("DOMContentLoaded", function () {
  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();

      const sectionId = this.getAttribute("href");
      const section = document.querySelector(sectionId);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Typing effect
  const professionText = document.querySelector("#home p");

  const professions = [
    "Aspiring Full-Stack Developer",
    "C++ Enthusiast",
    "JavaScript Developer",
    "Problem Solver",
  ];

  let professionIndex = 0;
  let characterIndex = 0;
  let isDeleting = false;

  function typeProfession() {
    if (!professionText) return;

    const currentProfession = professions[professionIndex];

    if (isDeleting) {
      characterIndex--;
    } else {
      characterIndex++;
    }

    professionText.textContent = currentProfession.substring(
      0,
      characterIndex
    );

    let typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && characterIndex === currentProfession.length) {
      typingSpeed = 1500;
      isDeleting = true;
    } else if (isDeleting && characterIndex === 0) {
      isDeleting = false;
      professionIndex = (professionIndex + 1) % professions.length;
      typingSpeed = 500;
    }

    setTimeout(typeProfession, typingSpeed);
  }

  typeProfession();

  // Reveal sections and cards while scrolling
  const elementsToAnimate = document.querySelectorAll(
    "section, .project-card, .skills-list li"
  );

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  elementsToAnimate.forEach(function (element) {
    element.classList.add("hidden");
    observer.observe(element);
  });

  // Active navigation link
  const sections = document.querySelectorAll("section");

  window.addEventListener("scroll", function () {
    let currentSection = "";

    sections.forEach(function (section) {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;

      if (
        window.scrollY >= sectionTop &&
        window.scrollY < sectionTop + sectionHeight
      ) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      link.classList.remove("active");

      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  });

  // Project card click effect
  const projectCards = document.querySelectorAll(".project-card");

  projectCards.forEach(function (card) {
    card.addEventListener("click", function () {
      this.classList.toggle("selected");
    });
  });

  // Automatically update footer year
  const footerText = document.querySelector("footer p");

  if (footerText) {
    const currentYear = new Date().getFullYear();

    footerText.innerHTML = `&copy; ${currentYear} Brijkishor | All Rights Reserved`;
  }
});