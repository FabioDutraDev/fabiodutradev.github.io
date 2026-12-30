const WHATSAPP = "5511931439331";

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const dados = new FormData(formulario);
    const texto = `Olá! Sou ${dados.get("nome")}.\n\n${dados.get("mensagem")}`;

    window.open(
        `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`,
        "_blank",
        "noopener"
    );
});
