/* script.js - interactivity for the portfolio */

/* runs when the page finishes loading */
window.onload = function () {
  ShowWelcome();
};

/* shows a welcome message at the top of the page */
function ShowWelcome() {
  var msg = document.getElementById("welcome-msg");
  if (msg) {
    msg.style.display = "block";

    /* hides the message after 3 seconds */
    setTimeout(function () {
      msg.style.display = "none";
    }, 3000);
  }
}

/* opens and closes the mobile menu */
function ShowMenu() {
  var btn = document.getElementById("button_menu");
  var nav = document.getElementsByClassName("main-menu");

  nav[0].classList.toggle("active");

  /* changes the button icon depending on state */
  if (nav[0].classList.contains("active")) {
    btn.innerHTML = "≡";
  } else {
    btn.innerHTML = "≡";
  }
}

/* changes the hero paragraph text on click */
function ChangeParagraph() {
  var para = document.getElementById("hero-para");

  if (para.dataset.changed === "true") {
    para.innerText =
      "I enjoy working with data, backend logic, and web development to create structured, functional, and meaningful systems.";
    para.dataset.changed = "false";
  } else {
    para.innerText =
      "I'm Valentina, a Telematics Engineering student at Riwi. I build things with Python, JavaScript, and whatever it takes to solve the problem.";
    para.dataset.changed = "true";
  }
}

/* shows or hides the extra info block in the About section */
function ToggleExtra() {
  var extra = document.getElementById("extra-info");
  var btn = document.getElementById(".btn-outline");

  if (extra.style.display === "block") {
    extra.style.display = "none";
    btn.innerText = "Show extra info";
  } else {
    extra.style.display = "block";
    btn.innerText = "Hide extra info";
  }
}


