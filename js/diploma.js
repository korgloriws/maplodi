// Tela do diploma: só abre com o código de teste na URL (?code=...&fornecedor=...)
var params = new URLSearchParams(window.location.search);

if (params.get('code') !== DADOS_DIPLOMA.codigoValidacao) {
    window.location.replace('index.html');
}

document.getElementById('codigoValidacao').textContent = DADOS_DIPLOMA.codigoValidacao;

// Botões de download (arquivos configurados em js/dados-diploma.js)
function baixarArquivo(arquivo, nomeAmigavel) {
    if (!arquivo) {
        alert('Demonstração: o arquivo "' + nomeAmigavel + '" não está disponível neste projeto.');
        return;
    }
    var link = document.createElement('a');
    link.href = encodeURI(arquivo);
    link.download = arquivo;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

document.querySelector('[data-download="xml"]').addEventListener('click', function () {
    baixarArquivo(DADOS_DIPLOMA.arquivoXml, 'XML Assinado');
});
document.querySelector('[data-download="pdf"]').addEventListener('click', function () {
    baixarArquivo(DADOS_DIPLOMA.arquivoPdf, 'Representação Visual');
});
