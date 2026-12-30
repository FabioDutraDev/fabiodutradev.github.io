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

/* modo claro e escuro: segue o sistema até o visitante escolher no botão */
const pagina = document.documentElement;
const botaoTema = document.getElementById("tema");

function aplicarTema(tema) {
    pagina.dataset.tema = tema;
    botaoTema.textContent = tema === "escuro" ? "Modo claro" : "Modo escuro";
}

botaoTema.addEventListener("click", () => {
    temaSalvo = pagina.dataset.tema === "escuro" ? "claro" : "escuro";
    aplicarTema(temaSalvo);
    try { localStorage.setItem("tema", temaSalvo); } catch {}
});

sistemaEscuro.addEventListener("change", () => {
    if (!temaSalvo) aplicarTema(sistemaEscuro.matches ? "escuro" : "claro");
});

aplicarTema(pagina.dataset.tema);
botaoTema.hidden = false;
