// Smooth Scroll for Navigation Links
document.querySelectorAll("nav a").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});


// Navbar Background Change on Scroll
window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    if (window.scrollY > 100) {
        header.style.background = "#000";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.5)";
    } else {
        header.style.background = "rgba(0,0,0,0.8)";
        header.style.boxShadow = "none";
    }
});


// Fade In Animation on Scroll
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.style.opacity = 1;
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => {
    section.style.opacity = 0;
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 1s ease";
    observer.observe(section);
});


// Button Ripple Effect
document.querySelectorAll(".btn").forEach(button => {
    button.addEventListener("click", function(e) {
        const circle = document.createElement("span");
        const diameter = Math.max(this.clientWidth, this.clientHeight);
        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;
        circle.style.left = `${e.clientX - this.offsetLeft - radius}px`;
        circle.style.top = `${e.clientY - this.offsetTop - radius}px`;
        circle.style.position = "absolute";
        circle.style.borderRadius = "50%";
        circle.style.background = "rgba(212,175,55,0.5)";
        circle.style.transform = "scale(0)";
        circle.style.animation = "ripple 0.6s linear";
        circle.style.pointerEvents = "none";

        this.appendChild(circle);

        setTimeout(() => circle.remove(), 600);
    });
});


// Contact Form Validation
const formInputs = document.querySelectorAll("input, textarea");

document.querySelector(".contact .btn").addEventListener("click", function(e) {
    let valid = true;

    formInputs.forEach(input => {
        if(input.value.trim() === ""){
            input.style.border = "1px solid red";
            valid = false;
        } else {
            input.style.border = "1px solid #333";
        }
    });

    if(!valid){
        e.preventDefault();
        alert("Please fill all fields correctly.");
    } else {
        alert("Message sent successfully!");
    }
});