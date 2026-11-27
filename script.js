
// TYPING ANIMATION

const typingElement = document.getElementById("typing");

const roles = [
    "Web Developer",
    "College Student",
    "Python Programmer",
    "AI Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeAnimation() {
    const currentRole = roles[roleIndex];

    typingElement.textContent = currentRole.substring(0, charIndex);

    if (!deleting) {
        charIndex++;

        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typeAnimation, 1200);
            return;
        }
    } else {
        charIndex--;

        if (charIndex < 0) {
            deleting = false;
            charIndex = 0;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeAnimation, deleting ? 60 : 110);
}

typeAnimation();


// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function() {
    navLinks.classList.toggle("open");

    menuBtn.textContent = navLinks.classList.contains("open")
        ? "✕"
        : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", function() {
        navLinks.classList.remove("open");
        menuBtn.textContent = "☰";
    });
});


// DARK AND LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("portfolioTheme") === "light") {
    document.body.classList.add("light");
    themeBtn.textContent = "☾";
}

themeBtn.addEventListener("click", function() {

    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    themeBtn.textContent = isLight ? "☾" : "☀";

    localStorage.setItem(
        "portfolioTheme",
        isLight ? "light" : "dark"
    );
});


// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".section, .project-card, .timeline-item, .about-container, .skills-container, .contact-container"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(function(entries) {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            // Animate skill progress bars
            const bars = entry.target.querySelectorAll(".progress div");

            bars.forEach(bar => {
                bar.classList.add("animate");
            });

            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const formMessage = document.getElementById("formMessage");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name.length < 2) {

        formMessage.style.color = "#ff6b81";
        formMessage.textContent =
            "Please enter a valid name.";

        return;
    }

    if (!emailPattern.test(email)) {

        formMessage.style.color = "#ff6b81";
        formMessage.textContent =
            "Please enter a valid email address.";

        return;
    }

    if (message.length < 10) {

        formMessage.style.color = "#ff6b81";
        formMessage.textContent =
            "Message must contain at least 10 characters.";

        return;
    }

    formMessage.style.color = "#36dce5";

    formMessage.textContent =
        "Form validated successfully! This demo does not send emails.";

    contactForm.reset();

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();
