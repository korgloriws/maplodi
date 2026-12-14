// Tela "Informações do Diploma" (recriação didática, sem backend).
var REGISTRO_TESTE = '1231693';
var DATA_COLACAO_TESTE = '2022-12-13'; // valor do <input type="date"> = 13/12/2022

document.getElementById('formInformacoes').addEventListener('submit', function (e) {
    e.preventDefault(); // o navegador já validou os campos "required"

    var data = document.getElementById('DataColacao').value;
    var numero = document.getElementById('NumeroRegistro').value.trim();
    var erro = document.getElementById('errorContainer');

    if (data === DATA_COLACAO_TESTE && numero === REGISTRO_TESTE) {
        window.location.href = 'registro.html?registro=' + encodeURIComponent(numero) +
                               '&data=' + encodeURIComponent(data);
    } else {
        erro.innerHTML = '<span class="text-danger">Diploma não encontrado. ' +
                         'Verifique a data de colação e o número de registro.</span>';
    }
});
