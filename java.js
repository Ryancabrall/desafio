document.addEventListener('DOMContentLoaded', function() {
    // Pega o formulário de login pelo ID
    const form = document.getElementById('loginForm');
    // Pega o elemento onde a mensagem de erro será exibida
    const mensagemErro = document.getElementById('mensagemErro');

    // Adiciona um "ouvinte" para o evento de submissão do formulário
    form.addEventListener('submit', function(event) {
        // Previne o comportamento padrão do formulário (recarregar a página)
        event.preventDefault();

        // Pega os valores digitados pelo usuário
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Define as credenciais válidas (para o exemplo)
        const usuarioCorreto = "teste";
        const senhaCorreta = "123";

        // Verifica as credenciais
        if (username === usuarioCorreto && password === senhaCorreta) {
            // Sucesso no login
            mensagemErro.textContent = "Login bem-sucedido! Redirecionando...";
            mensagemErro.style.color = "green";
            // Aqui você faria o redirecionamento para a página principal
            // Exemplo: window.location.href = "pagina_principal.html";
            
            // Simula um redirecionamento após 2 segundos
            setTimeout(() => {
                alert("Redirecionado para a página principal!");
                // A linha abaixo evitaria o loop, mas para o exemplo,
                // vamos apenas mostrar o alerta.
                // form.reset(); // Limpa o formulário
            }, 2000);

        } else {
            // Falha no login
            mensagemErro.textContent = "Usuário ou senha incorretos.";
            mensagemErro.style.color = "red";
        }
    });
});