// CUSTOM CURSOR
const cursor = document.createElement("div");
cursor.classList.add("cursor");
document.body.appendChild(cursor);

let mouseX = 0;
let mouseY = 0;
let cursorX = 0;
let cursorY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  cursorX += (mouseX - cursorX) * 0.15;
  cursorY += (mouseY - cursorY) * 0.15;

  cursor.style.left = cursorX + "px";
  cursor.style.top = cursorY + "px";

  requestAnimationFrame(animateCursor);
}

animateCursor();


// SCROLL REVEAL
const sections = document.querySelectorAll(".section");

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < triggerBottom) {
      section.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


// SKILL BOX CLICK HIGHLIGHT
const skillBoxes = document.querySelectorAll(".skill-box");

skillBoxes.forEach(skill => {
  skill.addEventListener("click", () => {
    skill.classList.toggle("active");
  });
});
document.addEventListener("DOMContentLoaded", function () {

  const homeTextArray = [
    "Aspiring Software Engineer",
    "Web Developer",
    "Problem Solver"
  ];

  let textIndex = 0;
  let charIndex = 0;
  const typingElement = document.querySelector(".typing-text");

  function typeEffect() {
    if (!typingElement) return;

    if (charIndex < homeTextArray[textIndex].length) {
      typingElement.textContent += homeTextArray[textIndex].charAt(charIndex);
      charIndex++;
      setTimeout(typeEffect, 80);
    } else {
      setTimeout(eraseEffect, 1500);
    }
  }

  function eraseEffect() {
    if (charIndex > 0) {
      typingElement.textContent =
        homeTextArray[textIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(eraseEffect, 50);
    } else {
      textIndex = (textIndex + 1) % homeTextArray.length;
      setTimeout(typeEffect, 300);
    }
  }

  typeEffect();

});