// Tela "Informações do Diploma" (recriação didática, sem backend).
var REGISTRO_TESTE = '1236129';
var DATA_COLACAO_TESTE = '2023-01-08'; // valor do <input type="date"> = 08/01/2023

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
