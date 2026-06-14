document.addEventListener('DOMContentLoaded', () => {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove a classe active de todos os botões
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Remove a classe active de todas as abas de conteúdo
            tabContents.forEach(content => content.classList.remove('active'));

            // Adiciona active ao botão clicado
            button.classList.add('active');
            
            // Pega o ID da aba correspondente através do atributo data-tab
            const targetTab = button.getAttribute('data-tab');
            document.getElementById(targetTab).classList.add('active');
        });
    });
});