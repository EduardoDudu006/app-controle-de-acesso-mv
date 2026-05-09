let dadosGlobais = {}; // Armazena os dados para o envio final

const relogio = () => {
    const clockEl = document.getElementById("live-clock");
    const dataEl = document.getElementById("dataAtual");
    const entradaEl = document.getElementById("horaEntrada");
    const agora = new Date();

    const dataF = agora.toLocaleDateString("pt-BR");
    if (dataEl) dataEl.value = dataF;
    if (clockEl)
        clockEl.innerHTML = `<strong>Sessão:</strong> ${dataF} às ${agora.toLocaleTimeString("pt-BR")}`;

    if (entradaEl && !entradaEl.value) {
        entradaEl.value = `${String(agora.getHours()).padStart(2, "0")}:${String(agora.getMinutes()).padStart(2, "0")}`;
    }
};

// 1. Primeiro Passo: Exibir para Conferência
document.getElementById("formAcesso").addEventListener("submit", function (e) {
    e.preventDefault();

    dadosGlobais = {
        Data: document.getElementById("dataAtual").value,
        Entrada: document.getElementById("horaEntrada").value,
        Saida: document.getElementById("horaSaida").value || "Não informada",
        Nome: document.getElementById("nome").value,
        Documento: document.getElementById("documento").value,
        Setor: document.getElementById("setor").value,
        Contato: document.getElementById("contato").value,
        Empresa: document.getElementById("empresa").value,
        Atividade: document.getElementById("atividade").value,
    };

    const resumoDiv = document.getElementById("dadosResumo");
    resumoDiv.innerHTML = ""; // Limpa anterior

    for (let [chave, valor] of Object.entries(dadosGlobais)) {
        resumoDiv.innerHTML += `
            <div class="resumo-item">
                <strong>${chave}</strong>
                <span>${valor}</span>
            </div>`;
    }

    document.getElementById("conferencia").style.display = "block";
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
});

// 2. Segundo Passo: Enviar E-mail
document
    .getElementById("btnEnviarEmail")
    .addEventListener("click", function () {
        const destinatario = "administrativo@mv.com.br";
        const cc =
            "maria.silva@mv.com.br,marissan.rabelo@mv.com.br,kyara.marques@mv.com.br,portaria@mv.com.br";
        const assunto = encodeURIComponent(
            `Controle de Acesso: ${dadosGlobais.Nome} - ${dadosGlobais.Empresa}`,
        );

        let corpo = `DADOS DO CADASTRO DE ACESSO - EMPRESARIAL MV\n\n`;
        for (let [chave, valor] of Object.entries(dadosGlobais)) {
            corpo += `${chave}: ${valor}\n`;
        }

        const mailtoLink = `mailto:${destatario}?cc=${cc}&subject=${assunto}&body=${encodeURIComponent(corpo)}`;

        window.location.href = mailtoLink;

        alert("O seu aplicativo de e-mail será aberto para envio oficial.");
        document.getElementById("formAcesso").reset();
        document.getElementById("conferencia").style.display = "none";
    });

setInterval(relogio, 1000);
relogio();
