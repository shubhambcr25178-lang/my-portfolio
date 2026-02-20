// ===============================
// THEME TOGGLE
// ===============================

const themeToggle = document.querySelector(".theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
});

// ===============================
// TEXT SWITCH EFFECT
// ===============================

const roles = ["Web Enthusiast", "Software Engineer"];
const textElement = document.getElementById("changing-text");

let roleIndex = 0;

function changeText() {
    textElement.style.opacity = 0;

    setTimeout(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        textElement.textContent = roles[roleIndex];
        textElement.style.opacity = 1;
    }, 500);
}

// Initial text
textElement.textContent = roles[0];

// Change every 2.5 seconds
setInterval(changeText, 2500);



const text = ["Web Enthusiast", "Software Engineer"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {

    if (count === text.length) {
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.getElementById("typing").textContent = letter;

    if (letter.length === currentText.length) {
        setTimeout(() => {
            index = 0;
            count++;
        }, 1000);
    }

    setTimeout(type, 100);
})();


document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    if(name && email && subject && message) {
        alert("Message sent successfully! 🚀");
        this.reset();
    } else {
        alert("Please fill all fields!");
    }

});
