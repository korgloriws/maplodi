// Tela de resultado da consulta de registro: só abre com os dados de teste na URL.
// (Constantes em js/informacoes.js -> REGISTRO_TESTE / DATA_COLACAO_TESTE)
var params = new URLSearchParams(window.location.search);

if (params.get('registro') !== '1231693' || params.get('data') !== '2022-12-13') {
    window.location.replace('informacoes.html');
}
