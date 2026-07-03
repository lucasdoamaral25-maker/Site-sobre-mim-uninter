
const formulario = document.getElementById("formulario");
const mensagem = document.getElementById("mensagem");
const contador = document.getElementById("contador");
const sucesso = document.getElementById("sucesso");

// Contador de caracteres
mensagem.addEventListener("input", () => {
    contador.textContent = `${mensagem.value.length}/100`;
});

// Envio do formulário
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    // Verifica se é um Gmail
    if (!email.endsWith("@gmail.com")) {
        alert("O e-mail deve terminar com @gmail.com");
        return;
    }

    // Exibe a mensagem de sucesso
    sucesso.textContent = "Enviado com sucesso!";
    sucesso.classList.remove("oculto");

    // Limpa os campos
    formulario.reset();

    // Reinicia o contador
    contador.textContent = "0/100";

    // Esconde a mensagem após 3 segundos (opcional)
    setTimeout(() => {
        sucesso.classList.add("oculto");
    }, 3000);
});