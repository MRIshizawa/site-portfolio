// ========================================
// Menu Mobile — Abrir/Fechar
// ========================================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
});

// ---------------------------------------------------------------- Fechar menu ao clicar em um link ----------------------------------------------------------------
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.textContent = '☰';
    });
});

// ========================================
// Animação de revelação ao rolar (Scroll Reveal)
// ========================================
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ========================================
// Fundo da navbar ao rolar a página
// ========================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 15, 0.9)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.7)';
    }
});

// ========================================
// Efeito parallax suave nos brilhos de fundo (imagens de fundo se movem mais lentamente do que o conteúdo em primeiro plano durante a rolagem da página)
// ========================================
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 30;
    const y = (e.clientY / window.innerHeight - 0.5) * 30;
    document.querySelectorAll('.bg-glow').forEach((glow, i) => {
        const factor = (i + 1) * 0.5;
        glow.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
});

// ========================================
// Alternador de Tema (Modo Claro / Escuro)
// ========================================
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// Verificar se há um tema salvo no localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    body.classList.add('light-mode');
    themeToggle.textContent = '☀️';
}

// ----------------------------------------------------------------   Alternar tema ao clicar no botão ----------------------------------------------------------------
themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    const isLight = body.classList.contains('light-mode');

    // ---------------------------------------------------------------- Atualizar ícone do botão ----------------------------------------------------------------
    themeToggle.textContent = isLight ? '☀️' : '🌙';

    // ---------------------------------------------------------------- Salvar preferência no localStorage ----------------------------------------------------------------
    localStorage.setItem('theme', isLight ? 'light' : 'dark');

    // ---------------------------------------------------------------- Atualizar cor de fundo da navbar de acordo com o tema ----------------------------------------------------------------
    if (window.scrollY > 50) {
        navbar.style.background = isLight
            ? 'rgba(255, 255, 255, 0.9)'
            : 'rgba(10, 10, 15, 0.9)';
    } else {
        navbar.style.background = isLight
            ? 'rgba(255, 255, 255, 0.7)'
            : 'rgba(10, 10, 15, 0.7)';
    }
});

// ---------------------------------------------------------------- Atualizar a navbar scroll para respeitar o tema atual ----------------------------------------------------------------
window.removeEventListener('scroll', () => {}); // limpar listener antigo
window.addEventListener('scroll', () => {
    const isLight = body.classList.contains('light-mode');
    if (window.scrollY > 50) {
        navbar.style.background = isLight
            ? 'rgba(255, 255, 255, 0.9)'
            : 'rgba(10, 10, 15, 0.9)';
    } else {
        navbar.style.background = isLight
            ? 'rgba(255, 255, 255, 0.7)'
            : 'rgba(10, 10, 15, 0.7)';
    }
});
