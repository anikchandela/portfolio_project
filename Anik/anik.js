
// Select all portfolio sections
const sections = document.querySelectorAll(
    "main section[id]"
);

// Select all navigation links
const navLinks = document.querySelectorAll(
    "nav a"
);


// Detect scrolling
window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });


    // Highlight the active navigation link
    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});
