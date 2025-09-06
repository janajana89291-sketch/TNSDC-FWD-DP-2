// Typewriter Effect

const text = "Computer Science Student | Passionate Coder | Future Zoho Engineer";

let i = 0;

function typeWriter() {

  if (i < text.length) {

    document.getElementById("tagline").innerHTML += text.charAt(i);

    i++;

    setTimeout(typeWriter, 70);

  }

}

typeWriter();

// Say Hello Button

function sayHello() {

  alert("Hello 👋! Thanks for checking out my portfolio 😄");

}

// Dark Mode Toggle

document.getElementById("toggleMode").addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

}



