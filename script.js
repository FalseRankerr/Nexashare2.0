// ===================================
// SISTEMA DE TEMA (CLARO/ESCURO)
// ===================================
const body = document.body;
// Suporta múltiplos IDs para o botão de tema
const themeToggle = document.getElementById('theme-toggle') || document.getElementById('botao-tema');

// Carrega o tema salvo no armazenamento local
const savedTema = localStorage.getItem('tema');
if (savedTema === 'escuro') {
  body.classList.add('modo-escuro');
  if (themeToggle) themeToggle.textContent = '☀️'; // Sol
} else {
  if (themeToggle) themeToggle.textContent = '🌙'; // Lua
}


// Adiciona o evento de clique ao botão, se ele existir
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      body.classList.toggle('modo-escuro');

      if (body.classList.contains('modo-escuro')) {
        themeToggle.textContent = '☀️'; // Sol
        try { localStorage.setItem('tema', 'escuro'); } catch(e) {}
      } else {
        themeToggle.textContent = '🌙'; // Lua
        try { localStorage.setItem('tema', 'claro'); } catch(e) {}
      }
    });
}


// ===================================
// CALCULADORA DE BENEFÍCIOS DO ENEM
// ===================================

// Seleciona os elementos da calculadora ENEM
const calculateEnemBtn = document.getElementById('calculate-enem');
const resultEnemDiv = document.getElementById('result-enem');
const enemInputs = {
    ch: document.getElementById('nota-ch'),
    cn: document.getElementById('nota-cn'),
    ling: document.getElementById('nota-ling'),
    mat: document.getElementById('nota-mat'),
    red: document.getElementById('nota-red')
};

// Só inicializa a calculadora se todos os elementos necessários existirem
if (calculateEnemBtn && resultEnemDiv && Object.values(enemInputs).every(input => input)) {

    calculateEnemBtn.addEventListener('click', () => {
        // Bloqueio: se o usuário não estiver logado, redireciona para login
        try {
            var logged = JSON.parse(localStorage.getItem('nexa_logged_in'));
            if (!logged) { window.location.href = 'login.html'; return; }
        } catch(e) { window.location.href = 'login.html'; return; }

        // 1. Coleta e valida as notas
        const notas = {};
        let hasError = false;
        for (const key in enemInputs) {
            const value = parseFloat(enemInputs[key].value);
            if (isNaN(value) || value < 0 || value > 1000) {
                hasError = true;
                break;
            }
            notas[key] = value;
        }

        if (hasError) {
            resultEnemDiv.innerHTML = `<p class="error">Por favor, insira todas as notas corretamente (valores entre 0 e 1000).</p>`;
            resultEnemDiv.style.display = 'block'; // Garante que o erro seja visível
            return;
        }

        // 2. Calcula a média final
        const mediaFinal = (notas.ch + notas.cn + notas.ling + notas.mat + notas.red) / 5;

        // 3. Define as funções de cálculo de desconto para cada faculdade
        const getDescontoUnisuam = (media) => {
            if (media >= 800) return '<strong>85% de bolsa</strong> (para todo o curso)';
            if (media >= 700) return '<strong>70% de bolsa</strong> (para todo o curso)';
            if (media >= 600) return '<strong>60% de bolsa</strong> (para todo o curso)';
            if (media >= 400) return '<strong>55% de bolsa</strong> (para todo o curso)';
            if (media >= 300) return '<strong>50% de bolsa</strong> (para todo o curso)';
            return 'Não elegível (mínimo 300 pontos)';
        };

        const getDescontoEstacio = (media) => {
            if (media >= 900) return '<strong>100% no 1º semestre</strong> + até 55% no resto do curso';
            if (media >= 700) return '<strong>Até 70% no 1º semestre</strong> + até 50% no resto do curso';
            if (media >= 500) return '<strong>Até 60% no 1º semestre</strong> + até 45% no resto do curso';
            if (media >= 300) return '<strong>Até 50% no 1º semestre</strong> + até 40% no resto do curso';
            return 'Não elegível (mínimo 300 pontos)';
        };

        const getDescontoIbmr = (media) => {
            if (media >= 900) return '<strong>100% no 1º semestre</strong> + até 50% no resto do curso';
            if (media >= 701) return '<strong>Até 70% no 1º semestre</strong> + até 50% no resto do curso';
            if (media >= 501) return '<strong>Até 60% no 1º semestre</strong> + até 45% no resto do curso';
            if (media >= 300) return '<strong>Até 50% no 1º semestre</strong> + até 40% no resto do curso';
            return 'Não elegível (mínimo 300 pontos)';
        };
        
        const getDescontoUva = (media) => {
            if (media >= 750) return '<strong>100% de bolsa</strong> (para todo o curso)';
            if (media >= 650) return '<strong>Até 60% de bolsa</strong> (para todo o curso)';
            if (media >= 550) return '<strong>Até 50% de bolsa</strong> (para todo o curso)';
            if (media >= 450) return '<strong>Até 45% de bolsa</strong> (para todo o curso)';
            return 'Não elegível (mínimo 450 pontos)';
        };

        // 4. Monta o HTML do resultado final
        resultEnemDiv.innerHTML = `
            <div class="resultado-header">
                <h3>Sua Média Final do ENEM:</h3>
                <p class="media-final">${mediaFinal.toFixed(2)}</p>
            </div>
            <div class="faculdades-container">
                <div class="faculdade-card">
                    <h4>UNISUAM</h4>
                    <p>${getDescontoUnisuam(mediaFinal)}</p>
                </div>
                <div class="faculdade-card">
                    <h4>Estácio</h4>
                    <p>${getDescontoEstacio(mediaFinal)}</p>
                </div>
                <div class="faculdade-card">
                    <h4>IBMR</h4>
                    <p>${getDescontoIbmr(mediaFinal)}</p>
                </div>
                <div class="faculdade-card">
                    <h4>UVA (Veiga de Almeida)</h4>
                    <p>${getDescontoUva(mediaFinal)}</p>
                </div>
            </div>
            <p class="disclaimer">*Os descontos são baseados em políticas divulgadas pelas instituições e podem sofrer alterações. Consulte sempre o site oficial da faculdade.</p>
        `;

        resultEnemDiv.style.display = 'block'; // Torna a div de resultados visível
    });
}

// ==============================
// GERAL: sessão / saudação
// ==============================
function getLoggedUser() {
    try {
        var v = localStorage.getItem('nexa_logged_in');
        if (!v) return null;
        return JSON.parse(v);
    } catch(e) { return null; }
}

function applyGreeting() {
    var user = getLoggedUser();
    if (!user) return;
    // elementos com id user-greeting
    var els = document.querySelectorAll('#user-greeting');
    els.forEach(function(el) {
        // cria conteúdo com saudação e botão de logout
        // Preferir sempre o username salvo; caso não exista, usar a parte antes do @ do e-mail.
        var displayName = '';
        if (user.username && user.username.toString().trim() !== '') {
            displayName = user.username.toString();
        } else if (user.email) {
            try {
                displayName = user.email.toString().split('@')[0];
            } catch (e) { displayName = 'Usuário'; }
        } else {
            displayName = 'Usuário';
        }
        el.textContent = 'Olá, ' + displayName;
        // cria ou atualiza botão de logout ao lado
        var next = el.nextElementSibling;
        if (!next || !next.classList || !next.classList.contains('nexa-logout')) {
            var btn = document.createElement('a');
            btn.href = '#';
            btn.className = 'nexa-logout';
            btn.style.marginLeft = '10px';
            btn.style.fontWeight = '600';
            btn.textContent = 'Sair';
            btn.addEventListener('click', function(ev){ ev.preventDefault(); doLogout(); });
            el.parentNode.insertBefore(btn, el.nextSibling);
        }
    });

    // Esconder links de login/cadastro se existirem
    var loginLinks = document.querySelectorAll('a[href="login.html"], a[href="cadastro.html"]');
    loginLinks.forEach(function(a){ a.style.display = 'none'; });
}

function doLogout() {
    // animação curta de fade antes de limpar sessão
    var els = document.querySelectorAll('#user-greeting');
    els.forEach(function(el){
        el.classList.add('logout-anim');
        var nxt = el.nextElementSibling; if(nxt && nxt.classList && nxt.classList.contains('nexa-logout')) nxt.classList.add('logout-anim');
    });
    setTimeout(function(){
        try { localStorage.removeItem('nexa_logged_in'); } catch(e) {}
        // remove greeting text and logout buttons
        var els2 = document.querySelectorAll('#user-greeting');
        els2.forEach(function(el){ el.textContent = ''; var nxt = el.nextElementSibling; if(nxt && nxt.classList && nxt.classList.contains('nexa-logout')) nxt.remove(); el.classList.remove('logout-anim'); });
        // mostrar links de login/cadastro
        var loginLinks = document.querySelectorAll('a[href="login.html"], a[href="cadastro.html"]');
        loginLinks.forEach(function(a){ a.style.display = ''; });
        // reaplica proteção da calculadora
        protectCalculatorIfNeeded();
    }, 350);
}

// Protege a calculadora: se não logado, mostra overlay e redireciona ao tentar usar
function protectCalculatorIfNeeded() {
    var user = getLoggedUser();
    var calc = document.querySelector('.calculator');
    if (!calc) return;
    // garante position relative para posicionar overlay
    if (window.getComputedStyle(calc).position === 'static') calc.style.position = 'relative';
    // remove qualquer overlay antigo
    var old = calc.querySelector('.calculator-overlay'); if (old) old.remove();
    if (!user) {
        // desabilita inputs
        Object.values(enemInputs).forEach(function(i){ if(i) i.disabled = true; });
        if (calculateEnemBtn) {
            calculateEnemBtn.textContent = 'Faça login para usar';
            // garantir que o click leve ao login
            calculateEnemBtn.onclick = function(){ window.location.href = 'login.html'; };
        }
        var overlay = document.createElement('div');
        overlay.className = 'calculator-overlay';
        overlay.style.position = 'absolute';
        overlay.style.inset = '0';
        overlay.style.background = 'rgba(255,255,255,0.85)';
        overlay.style.display = 'flex';
        overlay.style.alignItems = 'center';
        overlay.style.justifyContent = 'center';
        overlay.style.borderRadius = window.getComputedStyle(calc).borderRadius || '12px';
        overlay.style.zIndex = '25';
        overlay.innerHTML = '<div style="text-align:center; padding:12px;"><p style="margin-bottom:8px; font-weight:700;">Faça login para usar a calculadora</p><a href="login.html" style="padding:8px 12px; background:#0056b3; color:#fff; border-radius:8px; text-decoration:none;">Entrar</a></div>';
        calc.appendChild(overlay);
    } else {
        // habilita inputs
        Object.values(enemInputs).forEach(function(i){ if(i) i.disabled = false; });
        if (calculateEnemBtn) {
            calculateEnemBtn.textContent = 'Verificar Descontos';
            calculateEnemBtn.onclick = null; // restaura comportamento para event listener
        }
    }
}

// Executa na carga
document.addEventListener('DOMContentLoaded', function(){
    applyGreeting();
    protectCalculatorIfNeeded();
});