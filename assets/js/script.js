// ======================================
// Sticky Navbar
// ======================================

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.padding = "12px 0";
        navbar.style.background = "#081b29";

    } else {

        navbar.style.padding = "18px 0";
        navbar.style.background = "rgba(8,27,41,.90)";

    }

});


// ======================================
// Active Navigation
// ======================================

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ======================================
// Reveal Animation
// ======================================

const revealElements = document.querySelectorAll(

    ".skill-card, .project-card, .education-card, .certificate-card, .timeline-content, .info-card"

);

function reveal() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop = element.getBoundingClientRect().top;

        if (revealTop < windowHeight - 120) {

            element.style.opacity = "1";

            element.style.transform = "translateY(0)";

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();


// ======================================
// Initial Animation Style
// ======================================

revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(60px)";

    element.style.transition = ".8s ease";

});


// ======================================
// Smooth Scroll
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});


// ======================================
// Footer Year
// ======================================

const footer = document.querySelector(".footer p:last-child");

const year = new Date().getFullYear();

footer.innerHTML = `© ${year} Shaik Jasmin. All Rights Reserved.`;