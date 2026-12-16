// Lógica da tela (recriação didática).
// No original: reCAPTCHA real + POST em /validador/validar-recaptcha.
// Aqui o captcha é simulado e não há backend.

var CODIGO_TESTE = '298.298.ac6b8a213da2'; // único código aceito nesta demonstração
var recaptchaToken = '';
var isSubmitting = false;
var originalBtnContent = '';

var submitBtn = document.getElementById('submitBtn');
var codeInput = document.getElementById('codeInput');
var captchaCheck = document.getElementById('fakeCaptchaCheck');

// --- reCAPTCHA simulado ---
captchaCheck.addEventListener('change', function () {
    if (captchaCheck.checked) {
        onRecaptchaSuccess('token-simulado');
    } else {
        onRecaptchaExpired();
    }
});

function onRecaptchaSuccess(token) {
    recaptchaToken = token;
    submitBtn.disabled = false;
}

function onRecaptchaExpired() {
    recaptchaToken = '';
    submitBtn.disabled = true;
    captchaCheck.checked = false;
}

// --- Utilitários de UI ---
function showError(message) {
    document.getElementById('errorContainer').innerHTML =
        '<span class="text-danger">' + message + '</span>';
}

function clearError() {
    document.getElementById('errorContainer').innerHTML = '';
}

function setLoadingState(loading) {
    if (loading) {
        isSubmitting = true;
        originalBtnContent = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        submitBtn.innerHTML = '<span class="btn-spinner" role="status" aria-label="Processando"></span>';
    } else {
        isSubmitting = false;
        submitBtn.innerHTML = originalBtnContent;
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
    }
}

function showLoadingOverlay() {
    document.getElementById('loadingOverlay').style.display = 'flex';
}

function hideLoadingOverlay() {
    document.getElementById('loadingOverlay').style.display = 'none';
}

// --- Validação ---
function submitValidation() {
    if (isSubmitting) return;

    var code = codeInput.value.trim();

    if (!code) {
        showError('Digite o código de verificação do documento.');
        return;
    }

    if (!recaptchaToken) {
        showError('Complete a verificação do reCAPTCHA.');
        return;
    }

    clearError();
    setLoadingState(true);
    showLoadingOverlay();

    // Simula a chamada ao servidor (~1,2s)
    setTimeout(function () {
        if (code === CODIGO_TESTE) {
            // Código válido: abre a tela do diploma (o site real faz o mesmo, via servidor)
            window.location.href = 'diploma.html?code=' + encodeURIComponent(code) + '&fornecedor=AVMB';
            return;
        }

        hideLoadingOverlay();
        setLoadingState(false);
        showError('Código de validação não encontrado. Verifique e tente novamente.');
    }, 1200);
}

submitBtn.addEventListener('click', submitValidation);

codeInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !submitBtn.disabled) submitValidation();
});
