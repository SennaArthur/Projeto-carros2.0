// =====================
//  MODO CLARO / ESCURO
// =====================
const temaBtn = document.getElementById('tema-btn');
const body = document.body;

const temaSalvo = localStorage.getItem('tema') || 'escuro';
aplicarTema(temaSalvo);

temaBtn.addEventListener('click', () => {
    const temaAtual = body.getAttribute('data-tema');
    const novoTema = temaAtual === 'claro' ? 'escuro' : 'claro';
    aplicarTema(novoTema);
    localStorage.setItem('tema', novoTema);
});

function aplicarTema(tema) {
    body.setAttribute('data-tema', tema);
    temaBtn.textContent = tema === 'claro' ? '🌙 Modo Escuro' : '☀️ Modo Claro';
}

// =====================
//  FAVORITOS
// =====================
let favoritos = JSON.parse(localStorage.getItem('favoritos')) || [];

function salvarFavoritos() {
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
}

function renderizarFavoritos() {
    const lista = document.getElementById('lista-favoritos');
    const secao = document.getElementById('secao-favoritos');
    lista.innerHTML = '';

    if (favoritos.length === 0) {
        lista.innerHTML = '<p style="color: gray;">Nenhum carro favoritado ainda.</p>';
    } else {
        favoritos.forEach((nome, index) => {
            const item = document.createElement('div');
            item.className = 'fav-item';
            item.innerHTML = `
                <span>⭐ ${nome}</span>
                <button class="fav-remover" onclick="removerFavorito(${index})">✕ Remover</button>
            `;
            lista.appendChild(item);
        });
    }
}

function toggleFavorito(nome, btn) {
    const index = favoritos.indexOf(nome);
    if (index === -1) {
        favoritos.push(nome);
        btn.textContent = '★ Favoritado';
        btn.classList.add('favoritado');
    } else {
        favoritos.splice(index, 1);
        btn.textContent = '☆ Favoritar';
        btn.classList.remove('favoritado');
    }
    salvarFavoritos();
    renderizarFavoritos();
}

function removerFavorito(index) {
    const nome = favoritos[index];
    favoritos.splice(index, 1);
    salvarFavoritos();
    renderizarFavoritos();
    // Atualiza botão na página
    document.querySelectorAll('.btn-favoritar').forEach(btn => {
        if (btn.getAttribute('data-carro') === nome) {
            btn.textContent = '☆ Favoritar';
            btn.classList.remove('favoritado');
        }
    });
}

// Inicializa botões de favorito com estado salvo
function inicializarBotoesFavorito() {
    document.querySelectorAll('.btn-favoritar').forEach(btn => {
        const nome = btn.getAttribute('data-carro');
        if (favoritos.includes(nome)) {
            btn.textContent = '★ Favoritado';
            btn.classList.add('favoritado');
        }
        btn.addEventListener('click', () => toggleFavorito(nome, btn));
    });
    renderizarFavoritos();
}

inicializarBotoesFavorito();