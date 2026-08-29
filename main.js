const navLinks = document.querySelectorAll(".topbar nav a");


// ─────────────────────────────────────────────
// NAVIGATION
// ─────────────────────────────────────────────

navLinks.forEach((link) => {
  link.addEventListener("click", () => {

    navLinks.forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});


// ─────────────────────────────────────────────
// TERMINAL CURSOR
// ─────────────────────────────────────────────

const cursor = document.querySelector(".cursor");

if (cursor) {

  setInterval(() => {

    cursor.style.opacity =
      cursor.style.opacity === "0"
        ? "1"
        : "0";

  }, 600);

}


// ─────────────────────────────────────────────
// ACTIVE SECTION DETECTION
// ─────────────────────────────────────────────

const sections =
  document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {

  const sectionObserver =
    new IntersectionObserver(
      (entries) => {

        entries.forEach((entry) => {

          if (!entry.isIntersecting) {
            return;
          }

          const currentSection =
            entry.target.id;

          navLinks.forEach((link) => {

            const target =
              link.getAttribute("href");

            link.classList.toggle(
              "active",
              target === `#${currentSection}`
            );

          });

        });

      },
      {
        rootMargin: "-35% 0px -55% 0px"
      }
    );


  sections.forEach((section) => {
    sectionObserver.observe(section);
  });

}