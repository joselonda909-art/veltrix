const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

if (navLinks) {
    document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

function enviarOrcamento(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const servico = document.getElementById("servico").value;
    const descricao = document.getElementById("descricao").value;

    const numero = "244924127330";

    const mensagem =
        "NOVO PEDIDO DE ORÇAMENTO - VELTRIX\n\n" +
        "Nome: " + nome + "\n" +
        "Email: " + email + "\n" +
        "Serviço: " + servico + "\n" +
        "Projeto: " + descricao;

    const url = "https://wa.me/" + numero +
        "?text=" + encodeURIComponent(mensagem);

    window.open(url, "_blank");
}
