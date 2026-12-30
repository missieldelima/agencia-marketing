document.querySelectorAll(".js-year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

const newsForm = document.getElementById("newsletter-form");
if (newsForm) {
  newsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("E-mail cadastrado com sucesso! Em breve enviaremos novidades.");
    newsForm.reset();
  });
}
