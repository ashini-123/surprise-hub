
// Surprise Hub JavaScript

// 1. Welcome Message
window.addEventListener("load", function () {
    console.log("Welcome to Surprise Hub! ❤️");
});

// 2. Explore Surprise Button
document.querySelectorAll('a[href="#surprises"]').forEach(button => {
    button.addEventListener("click", function () {
        document.querySelector("#surprises").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// 3. Surprise Alert
function showSurprise() {
    alert("🎁 Surprise! You are special. Keep smiling! ❤️");
}

// 4. Current Year in Footer
const yearElement = document.querySelector("footer p");

if (yearElement) {
    yearElement.textContent =
        "© " + new Date().getFullYear() +
        " Surprise Hub. All Rights Reserved.";
}

// 5. Card Animation
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", function () {
        card.style.transform = "scale(1.04)";

        setTimeout(() => {
            card.style.transform = "";
        }, 300);
    });
});

// 6. Contact Button
const contactButton = document.querySelector(
    '#contact .btn'
);

if (contactButton) {
    contactButton.addEventListener("click", function () {
        console.log("Thank you for contacting Surprise Hub!");
    });
}

// 7. Back to Top
const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";
backToTop.id = "backToTop";

backToTop.style.cssText = `
    position: fixed;
    bottom: 25px;
    right: 25px;
    width: 45px;
    height: 45px;
    border: none;
    border-radius: 50%;
    background: #ff4081;
    color: white;
    font-size: 25px;
    cursor: pointer;
    display: none;
    z-index: 1000;
`;

document.body.appendChild(backToTop);

window.addEventListener("scroll", function () {
    backToTop.style.display =
        window.scrollY > 300 ? "block" : "none";
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
