/* ================= HAMBURGER TOGGLE ================= */

const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

// Create dim overlay element
const navOverlay = document.createElement('div');
navOverlay.classList.add('nav-overlay');
document.body.appendChild(navOverlay);

function openMenu() {
    hamburger.classList.add('open');
    navLinks.classList.add('active');
    navOverlay.classList.add('active');
}

function closeMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('active');
    navOverlay.classList.remove('active');
}

hamburger.addEventListener('click', () => {
    navLinks.classList.contains('active') ? closeMenu() : openMenu();
});

// Close when clicking a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Close when clicking the dim overlay
navOverlay.addEventListener('click', closeMenu);

/* ================= TYPEWRITER ================= */

const words = ["Web Developer", "Python Developer"];
let wordIndex  = 0;
let charIndex  = 0;
let isDeleting = false;
const textElement = document.querySelector(".typewriter");

function typeEffect() {
    const currentWord = words[wordIndex];

    if (!isDeleting) {
        textElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentWord.length) {
            setTimeout(() => isDeleting = true, 1000);
        }
    } else {
        textElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }
    }
    setTimeout(typeEffect, isDeleting ? 60 : 120);
}
typeEffect();

/* ================= STAGGER ================= */

gsap.from(".hero-left > *", {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    delay: 4
});

gsap.from(".code-card", {
    x: 80,
    opacity: 0,
    duration: 1,
    delay: 4.5
});
/* ================= ABOUT SCROLL ANIMATION ================= */

gsap.from(".about-item", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 75%",
    },
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.3,
    ease: "power3.out"
});

gsap.from(".about-image", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 75%",
    },
    x: 80,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
});

/* ================= ORIGINAL LOADER ================= */

let percent     = 0;
let percentText = document.querySelector(".percent");
let text        = document.querySelector(".text");
let loader      = document.querySelector(".loader");
let wrapper     = document.querySelector(".loader-wrapper");
let overlay     = document.querySelector(".overlay");

let interval = setInterval(() => {
    percent++;
    percentText.innerHTML = percent + "%";

    if (percent >= 100) {
        clearInterval(interval);

        percentText.style.display = "none";
        text.innerHTML = "WELCOME";

        gsap.to(loader, { x: 8, duration: 0.05, repeat: 5, yoyo: true });

        setTimeout(() => {
            gsap.to(text, { opacity: 0, duration: 0.5 });
        }, 400);

        setTimeout(() => {
            gsap.to(loader, { scale: 40, duration: 2.5, ease: "expo.inOut" });
        }, 1000);

        setTimeout(() => {
            wrapper.style.display = "none";
            document.body.style.overflow = "auto";
        }, 3100);
    }
}, 10);

// theme logic

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

themeToggle.addEventListener("click", ()=>{
    body.classList.toggle("light-theme");

    const icon = themeToggle.querySelector("i");

    if(body.classList.contains("light-theme")){
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    } else {
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }
})

/* ================= SKILL ORBIT ROTATION ================= */

const orbitItems = document.querySelectorAll(".orbit-item");

orbitItems.forEach((item, index) => {
    const angle = (360 / orbitItems.length) * index;

    gsap.set(item, {
        rotation: angle,
        x: 150,
        transformOrigin: "-150px center"
    });

    gsap.to(item, {
        rotation: "+=360",
        repeat: -1,
        ease: "none",
        duration: 20
    });
});

/* ================= Project ================= */

const viewMoreBtn = document.querySelector(".view-more");
const viewLessBtn = document.querySelector(".view-less");
const extraCards = document.querySelectorAll(".project-card.extra");

viewMoreBtn.addEventListener("click", () => {
    extraCards.forEach(card => {
        card.classList.remove("hidden");
    });

    viewMoreBtn.style.display = "none";
    viewLessBtn.style.display = "inline-block";
});

viewLessBtn.addEventListener("click", () => {
    extraCards.forEach(card => {
        card.classList.add("hidden");
    });

    viewMoreBtn.style.display = "inline-block";
    viewLessBtn.style.display = "none";

    document.getElementById("projects").scrollIntoView({
        behavior: "smooth"
    });
});



 let form = document.getElementsByClassName("contact-form")[0];

form.addEventListener("submit", function(e) {
    e.preventDefault();   // stop page refresh
    
    alert("Successfully sent ✅");

    form.reset();   // 🔥 Clears the form
});


/* ================= SCROLL TO TOP ================= */

const scrollBtn = document.querySelector(".scroll-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        scrollBtn.style.display = "flex";
    } else {
        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});