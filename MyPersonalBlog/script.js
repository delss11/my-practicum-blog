
// ========================================
// 1. MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    // OPEN AND CLOSE MENU
    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("show");

        const isOpen = navLinks.classList.contains("show");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });


    // CLOSE MENU AFTER CLICKING A LINK
    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("show");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        });

    });


    // CLOSE MENU WHEN CLICKING OUTSIDE
    document.addEventListener("click", (event) => {

        const clickedInsideMenu = navLinks.contains(event.target);

        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navLinks.classList.remove("show");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

        }

    });

}


// ========================================
// 2. AUTOMATIC FOOTER YEAR
// ========================================

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


// ========================================
// 3. ACTIVE NAVIGATION LINKS
// ========================================

const sections = document.querySelectorAll(
    ".hero[id], main section[id]"
);

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);

function updateActiveLink() {

    let currentSection = "home";

    const scrollPosition = window.scrollY + 140;

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionBottom
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    // UPDATE ACTIVE NAVIGATION LINK
    navigationLinks.forEach(link => {

        link.classList.remove("active");

        const linkTarget = link.getAttribute("href");

        if (linkTarget === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}


// UPDATE ACTIVE LINK WHEN SCROLLING
window.addEventListener(
    "scroll",
    updateActiveLink,
    { passive: true }
);


// UPDATE ACTIVE LINK WHEN PAGE LOADS
window.addEventListener("load", updateActiveLink);

updateActiveLink();


// ========================================
// 4. SPIDER-MAN PHOTO EFFECT
// ========================================

const photoHover = document.getElementById("photoHover");

if (photoHover) {

    function toggleSpiderman() {

        photoHover.classList.toggle("show-spiderman");

    }

    // CLICK TO SHOW OR HIDE SPIDER-MAN
    photoHover.addEventListener("click", toggleSpiderman);

    // KEYBOARD ACCESSIBILITY
    photoHover.addEventListener("keydown", (event) => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            toggleSpiderman();

        }

    });

}
