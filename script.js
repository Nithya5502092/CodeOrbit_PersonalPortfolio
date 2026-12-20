
// ==========================================
// NITHYA SRI - PROFESSIONAL PORTFOLIO
// ==========================================


// 1. ELEMENTS

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");

const typingText = document.getElementById("typingText");
const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// 2. LUCIDE ICON INITIALIZATION

function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons();
    }
}


// 3. MOBILE NAVIGATION

function closeMobileMenu() {
    if (!navbar || !menuToggle) return;

    navbar.classList.remove("active");

    menuToggle.innerHTML = '<i data-lucide="menu"></i>';

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

    refreshIcons();
}

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", event => {

        event.stopPropagation();

        const isOpen = navbar.classList.toggle("active");

        menuToggle.innerHTML = isOpen
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        refreshIcons();
    });


    navLinks.forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });


    document.addEventListener("click", event => {

        if (
            !navbar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMobileMenu();
        }

    });


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMobileMenu();
        }

    });


    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {
            closeMobileMenu();
        }

    });

}


// 4. SMOOTH SECTION NAVIGATION

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const hash = link.getAttribute("href");

        if (!hash || hash === "#") return;

        const target = document.getElementById(
            hash.substring(1)
        );

        if (!target) return;

        event.preventDefault();

        const header = document.querySelector(".header");

        const headerHeight = header
            ? header.offsetHeight
            : 0;

        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerHeight;

        window.scrollTo({
            top: Math.max(0, targetPosition),
            behavior: reduceMotion ? "auto" : "smooth"
        });

        history.replaceState(null, "", hash);

        closeMobileMenu();

    });

});


// 5. TYPING ANIMATION

const typingWords = [
    "Dynamics 365 CRM",
    "Power Platform",
    "Web Development",
    "Software Development"
];

let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeAnimation() {

    if (!typingText) return;

    const currentWord = typingWords[wordIndex];

    if (!deleting) {

        characterIndex++;

        typingText.textContent =
            currentWord.substring(0, characterIndex);

        if (characterIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeAnimation, 1400);

            return;
        }

    } else {

        characterIndex--;

        typingText.textContent =
            currentWord.substring(0, characterIndex);

        if (characterIndex === 0) {

            deleting = false;

            wordIndex =
                (wordIndex + 1) % typingWords.length;

        }

    }

    setTimeout(
        typeAnimation,
        deleting ? 45 : 90
    );

}

if (typingText) {

    if (reduceMotion) {

        typingText.textContent = typingWords[0];

    } else {

        typeAnimation();

    }

}


// 6. SCROLL REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(".reveal");

if (
    reduceMotion ||
    !("IntersectionObserver" in window)
) {

    revealElements.forEach(element => {
        element.classList.add("show");
    });

} else {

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

}


// 7. STAGGER CARD ANIMATIONS

const animatedGroups = [
    ".skills-grid",
    ".projects-grid",
    ".certificates-grid",
    ".about-details"
];

animatedGroups.forEach(selector => {

    const group = document.querySelector(selector);

    if (!group) return;

    Array.from(group.children).forEach((card, index) => {

        card.style.transitionDelay =
            `${(index % 3) * 100}ms`;

    });

});


// 8. ACTIVE NAVIGATION ON SCROLL

const sections = document.querySelectorAll(
    "main section[id]"
);

function updateActiveNavigation() {

    let currentSection = "home";

    const scrollPosition = window.scrollY + 160;

    sections.forEach(section => {

        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;

        if (
            scrollPosition >= top &&
            scrollPosition < bottom
        ) {

            currentSection = section.id;

        }

    });

    navLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentSection}`
        );

    });

}


// 9. SCROLL PROGRESS BAR

function updateScrollProgress() {

    if (!scrollProgress) return;

    const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    if (scrollableHeight <= 0) {

        scrollProgress.style.width = "0%";

        return;
    }

    const percentage =
        (window.scrollY / scrollableHeight) * 100;

    scrollProgress.style.width =
        `${percentage}%`;

}


// 10. BACK TO TOP BUTTON

function updateBackToTop() {

    if (!backToTop) return;

    backToTop.classList.toggle(
        "visible",
        window.scrollY > 450
    );

}

if (backToTop) {

    backToTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "auto" : "smooth"
        });

        history.replaceState(null, "", "#home");

    });

}


// 11. OPTIMIZED SCROLL LISTENER

let scrollTicking = false;

window.addEventListener("scroll", () => {

    if (scrollTicking) return;

    scrollTicking = true;

    requestAnimationFrame(() => {

        updateActiveNavigation();
        updateScrollProgress();
        updateBackToTop();

        scrollTicking = false;

    });

}, { passive: true });


// 12. CONTACT FORM - EMAIL COMPOSE

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();


        if (!name || !email || !message) {

            formMessage.textContent =
                "Please complete all fields.";

            formMessage.style.color = "#f87171";

            return;
        }


        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            formMessage.textContent =
                "Please enter a valid email address.";

            formMessage.style.color = "#f87171";

            return;
        }


        const recipient = "nithyasanjana2@gmail.com";

        const subject = encodeURIComponent(
            `Portfolio Contact Message from ${name}`
        );

        const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Email: ${email}\n\n` +
            `Message:\n${message}`
        );


        formMessage.textContent =
            "Opening your email application...";

        formMessage.style.color = "#86efac";


        window.location.href =
            `mailto:${recipient}?subject=${subject}&body=${body}`;

    });

}


// 13. INITIAL PAGE SETUP

function initializePortfolio() {

    updateActiveNavigation();

    updateScrollProgress();

    updateBackToTop();

    refreshIcons();


    // Handle direct section links

    if (window.location.hash) {

        const targetId =
            window.location.hash.substring(1);

        const target =
            document.getElementById(targetId);

        if (target) {

            const header =
                document.querySelector(".header");

            const headerHeight = header
                ? header.offsetHeight
                : 0;

            const targetPosition =
                target.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

            window.scrollTo({
                top: Math.max(0, targetPosition),
                behavior: "auto"
            });

        }

    }

}


// 14. PAGE LOAD

window.addEventListener(
    "load",
    initializePortfolio
);


// ==========================================
// END OF NITHYA SRI PORTFOLIO
// ==========================================
