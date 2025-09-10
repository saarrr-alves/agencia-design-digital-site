const nav = document.querySelector(".nav-button");
const navList = document.querySelector(".nav__list");
const formMessage = document.querySelector(".form__message");

nav.addEventListener("click", () => {
  navList.classList.toggle("active");
});

document.querySelector(".contact__form").addEventListener("submit", function (e) {
  e.preventDefault();

  // Cria o alerta personalizado
  let customAlert = document.createElement("div");
  customAlert.textContent = "Mensagem enviada com sucesso!";
  customAlert.style.position = "fixed";
  customAlert.style.top = "20px";
  customAlert.style.right = "20px";
  customAlert.style.background = "#4caf50";
  customAlert.style.color = "#fff";
  customAlert.style.padding = "16px 24px";
  customAlert.style.borderRadius = "8px";
  customAlert.style.boxShadow = "0 2px 8px rgba(0,0,0,0.2)";
  customAlert.style.fontSize = "1.1rem";
  customAlert.style.zIndex = "1000";
  customAlert.style.transition = "opacity 0.3s";
  customAlert.style.opacity = "1";

  document.body.appendChild(customAlert);

  // Remove o alerta após 3 segundos
  setTimeout(() => {
    customAlert.style.opacity = "0";
    setTimeout(() => {
      customAlert.remove();
    }, 300);
  }, 3000);

  this.reset();
});