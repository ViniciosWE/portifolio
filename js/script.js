const alterarTema = document.getElementById("alterarTema");
const corpo = document.body;
const menuToggle = document.getElementById("menuToggle");
const menuNav = document.getElementById("menuNav");
const linksMenu = document.querySelectorAll(".nav-link");
const secoes = document.querySelectorAll(".secao");
const destino = document.getElementById("typing");
const form = document.getElementById("form-contato");
const successMsg = document.getElementById("mensagem-sucesso");

// Tema escuro inicial
corpo.classList.add("dark");
document.documentElement.classList.add("dark");
alterarTema.textContent = "🌙";
alterarTema.addEventListener("click", () => {
  corpo.classList.toggle("dark");
  document.documentElement.classList.toggle("dark");
  const darkMode = corpo.classList.contains("dark");
  alterarTema.textContent = darkMode ? "🌙" : "☀️";
  localStorage.setItem("tema", darkMode ? "dark" : "light");
});

// Menu Hamburger
menuToggle.addEventListener("click", () => {
  menuNav.classList.toggle("show");
  menuToggle.textContent = menuNav.classList.contains("show") ? "✖" : "☰";
  menuToggle.setAttribute("aria-expanded", menuNav.classList.contains("show"));
});

// Links do menu
linksMenu.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    secoes.forEach((secao) => (secao.style.display = "none"));
    linksMenu.forEach((l) => l.classList.remove("active"));
    document.querySelector(link.getAttribute("href")).style.display = "block";
    link.classList.add("active");
    menuNav.classList.remove("show");
    menuToggle.textContent = "☰";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Mostra só início
secoes.forEach((secao) => (secao.style.display = "none"));
document.querySelector("#inicio").style.display = "block";

// Typed Name
if (destino) {
  let index = 0;
  const texto = "Vinicios Weide Ebling";
  (function escrever() {
    destino.textContent = texto.slice(0, index);
    if (index < texto.length) {
      index++;
      setTimeout(escrever, 100);
    }
  })();
}

// Formulário de contato
if (form) {
  const submitBtn = form.querySelector("button[type='submit']");

  let enviando = false;
  let ultimoEnvio = 0;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const agora = Date.now();

    if (enviando) return;

    if (agora - ultimoEnvio < 30000) {
      alert("Aguarde 30 segundos antes de enviar outra mensagem.");
      return;
    }

    // Verifica o campo Honeypot
    const honeypot = form.querySelector('[name="_gotcha"]');

    if (honeypot && honeypot.value.trim() !== "") {
      return;
    }

    enviando = true;
    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<i class="fa-solid fa-spinner fa-spin"></i> Enviando...';

    try {
      const response = await fetch(form.action, {
        method: form.method,
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        ultimoEnvio = Date.now();

        successMsg.style.display = "block";
        form.reset();

        setTimeout(() => {
          successMsg.style.display = "none";
        }, 5000);
      } else {
        const data = await response.json();

        console.error("Erro Formspree:", response.status, data);

        alert(
          data.errors?.map((erro) => erro.message).join("\n") ||
            `Erro ao enviar. Código HTTP: ${response.status}`,
        );
      }
    } catch (error) {
      alert("Erro ao enviar a mensagem! Verifique sua conexão.");
    } finally {
      enviando = false;
      submitBtn.disabled = false;
      submitBtn.innerHTML =
        '<i class="fa-solid fa-paper-plane"></i> Enviar Mensagem';
    }
  });
}
