// Botões do cabeçalho (compartilhado entre as telas).
// No original, enviam um POST de formulário para /diploma-digital/diploma.
document.querySelectorAll('[data-acao]').forEach(function (btn) {
    btn.addEventListener('click', function () {
        var acao = btn.getAttribute('data-acao');
        if (acao === 'InformacoesDiploma') {
            window.location.href = 'informacoes.html';
        } else if (acao === 'BaixarDiplomasAnulados') {
            // Dispara o download do ZIP que está na mesma pasta do projeto
            var link = document.createElement('a');
            link.href = 'DiplomasAnulados.zip';
            link.download = 'DiplomasAnulados.zip';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }
    });
});
