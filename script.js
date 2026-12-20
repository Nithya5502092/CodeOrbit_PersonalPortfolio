
// ==========================================
// NITHYA SRI - PORTFOLIO JAVASCRIPT
// ==========================================


// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}


// Close mobile menu when clicking a navigation link

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        if (menuToggle) {
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        }

    });

});


// Close menu when clicking outside

document.addEventListener("click", (event) => {

    if (
        navbar &&
        menuToggle &&
        !navbar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navbar.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    }

});


// Close menu using Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && navbar && menuToggle) {

        navbar.classList.remove("active");

        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    }

});


// ==========================================
// 2. FAST SMOOTH SCROLLING
// ==========================================

let scrollAnimationFrame = null;

function smoothScrollTo(targetPosition, duration = 350) {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

        window.scrollTo(0, targetPosition);
        return;

    }

    if (scrollAnimationFrame !== null) {
        cancelAnimationFrame(scrollAnimationFrame);
    }

    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    const startTime = performance.now();

    function animateScroll(currentTime) {

        const elapsed = currentTime - startTime;

        const progress = Math.min(elapsed / duration, 1);

        // Ease-out animation

        const easing = 1 - Math.pow(1 - progress, 3);

        window.scrollTo(
            0,
            startPosition + distance * easing
        );

        if (progress < 1) {

            scrollAnimationFrame =
                requestAnimationFrame(animateScroll);

        } else {

            scrollAnimationFrame = null;

        }

    }

    scrollAnimationFrame =
        requestAnimationFrame(animateScroll);

}


// Handle all internal navigation links

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        const targetElement = document.querySelector(targetId);

        if (!targetElement) return;

        event.preventDefault();

        if (navbar) {
            navbar.classList.remove("active");
        }

        if (menuToggle) {
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        }

        let targetPosition = 0;

        if (targetId !== "#home") {

            const header = document.querySelector(".header");

            const headerHeight = header
                ? header.offsetHeight
                : 0;

            targetPosition =
                targetElement.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

        }

        smoothScrollTo(targetPosition, 350);

        if (history.replaceState) {
            history.replaceState(null, "", targetId);
        }

    });

});


// ==========================================
// 3. SCROLL REVEAL ANIMATIONS
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }

    );

    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    // Fallback for older browsers

    revealElements.forEach(element => {

        element.classList.add("show");

    });

}


// ==========================================
// 4. STAGGER CARD ANIMATIONS
// ==========================================

const animatedGroups = [
    ".skills-grid",
    ".projects-grid",
    ".certificates-grid",
    ".about-details"
];

animatedGroups.forEach(groupSelector => {

    const group = document.querySelector(groupSelector);

    if (!group) return;

    const cards = group.children;

    Array.from(cards).forEach((card, index) => {

        card.style.transitionDelay =
            `${(index % 4) * 100}ms`;

    });

});


// ==========================================
// 5. ACTIVE NAVBAR ON SCROLL
// ==========================================

const sections = document.querySelectorAll(
    "main section[id]"
);

function updateActiveNavigation() {

    let currentSection = "";

    const scrollPosition = window.scrollY + 150;

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    // Home is active when at the top

    if (window.scrollY < 100) {
        currentSection = "home";
    }

    navLinks.forEach(link => {

        link.classList.remove("active");

        const linkTarget = link.getAttribute("href");

        if (
            linkTarget === `#${currentSection}` ||
            (currentSection === "hero" && linkTarget === "#home")
        ) {

            link.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveNavigation,
    { passive: true }
);

updateActiveNavigation();


// ==========================================
// 6. CONTACT FORM VALIDATION
// ==========================================

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

if (contactForm) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();

        // Check empty fields

        if (!name || !email || !message) {

            formMessage.textContent =
                "Please fill in all the fields.";

            formMessage.style.color = "#f87171";

            return;

        }

        // Validate email format

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.style.color = "#f87171";

            return;

        }

        // Display success message

        formMessage.textContent =
            `Thank you, ${name}! Your message has been received in this demo.`;

        formMessage.style.color = "#86efac";

        contactForm.reset();

    });

}


// ==========================================
// 7. INITIAL PAGE SETUP
// ==========================================

window.addEventListener("load", () => {

    updateActiveNavigation();

});


// ==========================================
// END OF NITHYA SRI PORTFOLIO JAVASCRIPT
// ==========================================
