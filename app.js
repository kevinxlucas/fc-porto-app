// FC Porto App - JavaScript - Atualizado Fevereiro 2026
// Fotos de: transfermarkt.pt (uso educativo)

const jogadores = [
    // Guarda-Redes
    { nome: "Diogo Costa", nacionalidade: "🇵🇹", idade: 25, posicao: "guarda-redes", numero: 99, 
      foto: "https://img.a.transfermarkt.technology/portrait/header/447070-1663688412.jpg" },
    { nome: "Cláudio Ramos", nacionalidade: "🇵🇹", idade: 34, posicao: "guarda-redes", numero: 1,
      foto: "https://img.a.transfermarkt.technology/portrait/header/90531-1589442028.jpg" },
    { nome: "Samuel Portugal", nacionalidade: "🇵🇹", idade: 31, posicao: "guarda-redes", numero: 94,
      foto: "https://img.a.transfermarkt.technology/portrait/header/350336-1574179097.jpg" },
    
    // Defesas
    { nome: "Otávio", nacionalidade: "🇧🇷", idade: 23, posicao: "defesas", numero: 4, detalhe: "Central",
      foto: "https://img.a.transfermarkt.technology/portrait/header/723048-1663688551.jpg" },
    { nome: "David Carmo", nacionalidade: "🇵🇹", idade: 26, posicao: "defesas", numero: 3, detalhe: "Central", 
      foto: "https://img.a.transfermarkt.technology/portrait/header/475033-1612450419.jpg" },
    { nome: "Iván Marcano", nacionalidade: "🇪🇸", idade: 38, posicao: "defesas", numero: 5, detalhe: "Central",
      foto: "https://img.a.transfermarkt.technology/portrait/header/62222-1637761079.jpg" },
    { nome: "Zaidu Sanusi", nacionalidade: "🇳🇬", idade: 28, posicao: "defesas", numero: 22, detalhe: "Lateral Esquerdo",
      foto: "https://img.a.transfermarkt.technology/portrait/header/404848-1589442105.jpg" },
    { nome: "João Mendes", nacionalidade: "🇵🇹", idade: 23, posicao: "defesas", numero: 52, detalhe: "Lateral Esquerdo",
      foto: "https://img.a.transfermarkt.technology/portrait/header/476147-1646321355.jpg" },
    { nome: "Rodrigo Mora", nacionalidade: "🇵🇹", idade: 18, posicao: "defesas", numero: 44, detalhe: "Lateral Direito",
      foto: "" },
    { nome: "Martim Fernandes", nacionalidade: "🇵🇹", idade: 20, posicao: "defesas", numero: 20, detalhe: "Lateral Direito",
      foto: "https://img.a.transfermarkt.technology/portrait/header/776957-1678399466.jpg" },
    { nome: "Jorge Sánchez", nacionalidade: "🇲🇽", idade: 27, posicao: "defesas", numero: 15, detalhe: "Lateral Direito",
      foto: "https://img.a.transfermarkt.technology/portrait/header/271078-1663688603.jpg" },
    
    // Médios
    { nome: "Alan Varela", nacionalidade: "🇦🇷", idade: 24, posicao: "medios", numero: 22, detalhe: "Médio Defensivo",
      foto: "https://img.a.transfermarkt.technology/portrait/header/523303-1663688652.jpg" },
    { nome: "Nico González", nacionalidade: "🇦🇷", idade: 23, posicao: "medios", numero: 16, detalhe: "Médio Defensivo",
      foto: "https://img.a.transfermarkt.technology/portrait/header/503624-1691077504.jpg" },
    { nome: "Marko Grujić", nacionalidade: "🇷🇸", idade: 29, posicao: "medios", numero: 8, detalhe: "Médio Defensivo",
      foto: "https://img.a.transfermarkt.technology/portrait/header/257614-1589442183.jpg" },
    { nome: "Fábio Vieira", nacionalidade: "🇵🇹", idade: 25, posicao: "medios", numero: 50, detalhe: "Médio Ofensivo",
      foto: "https://img.a.transfermarkt.technology/portrait/header/419276-1637761111.jpg" },
    { nome: "Vasco Sousa", nacionalidade: "🇵🇹", idade: 23, posicao: "medios", numero: 87, detalhe: "Médio Ofensivo",
      foto: "https://img.a.transfermarkt.technology/portrait/header/498323-1612450384.jpg" },
    { nome: "André Franco", nacionalidade: "🇵🇹", idade: 27, posicao: "medios", numero: 25, detalhe: "Médio Ofensivo",
      foto: "https://img.a.transfermarkt.technology/portrait/header/406226-1605701260.jpg" },
    { nome: "Bernardo Folha", nacionalidade: "🇵🇹", idade: 23, posicao: "medios", numero: 85, detalhe: "Médio Ofensivo",
      foto: "https://img.a.transfermarkt.technology/portrait/header/498325-1612450414.jpg" },
    { nome: "Danny Namaso", nacionalidade: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", idade: 25, posicao: "medios", numero: 42, detalhe: "Extremo",
      foto: "https://img.a.transfermarkt.technology/portrait/header/434128-1663688677.jpg" },
    
    // Avançados
    { nome: "Samu Aghehowa", nacionalidade: "🇳🇬", idade: 21, posicao: "avancados", numero: 9, detalhe: "Ponta de Lança",
      foto: "https://img.a.transfermarkt.technology/portrait/header/688984-1691077504.jpg" },
    { nome: "Gonçalo Borges", nacionalidade: "🇵🇹", idade: 24, posicao: "avancados", numero: 11, detalhe: "Extremo",
      foto: "https://img.a.transfermarkt.technology/portrait/header/476123-1646321355.jpg" },
    { nome: "William Gomes", nacionalidade: "🇵🇹", idade: 19, posicao: "avancados", numero: 90, detalhe: "Ponta de Lança",
      foto: "https://img.a.transfermarkt.technology/portrait/header/776955-1682424815.jpg" },
    { nome: "Rodrigo Fernandes", nacionalidade: "🇵🇹", idade: 19, posicao: "avancados", numero: 78, detalhe: "Extremo",
      foto: "" },
];

function criarCardJogador(jogador) {
    const posicaoClass = `posicao-${jogador.posicao}`;
    const posicaoNomes = {
        'guarda-redes': 'Guarda-Redes',
        'defesas': 'Defesa',
        'medios': 'Médio',
        'avancados': 'Avançado'
    };
    
    const fotoHtml = jogador.foto 
        ? `<img src="${jogador.foto}" alt="${jogador.nome}" class="jogador-foto" loading="lazy" onerror="this.parentElement.querySelector('.jogador-foto-placeholder').style.display='flex'; this.style.display='none'">`
        : '';
    
    const placeholderLetra = jogador.nome.split(' ').pop().charAt(0);
    
    return `
        <div class="jogador-card" data-posicao="${jogador.posicao}">
            <div class="jogador-foto-container">
                ${fotoHtml}
                <div class="jogador-foto-placeholder" style="${jogador.foto ? 'display:none' : 'display:flex'}">${placeholderLetra}</div>
            </div>
            <h4>#${jogador.numero} ${jogador.nome} ${jogador.nacionalidade}</h4>
            <div class="jogador-info">
                <span>📅 ${jogador.idade} anos</span>
                <span>⭐ ${2026 - jogador.idade}</span>
            </div>
            <span class="posicao-tag ${posicaoClass}">${posicaoNomes[jogador.posicao]}</span>
            ${jogador.detalhe ? `<div class="jogador-detalhe">${jogador.detalhe}</div>` : ''}
        </div>
    `;
}

function renderizarJogadores(filtro = 'todos') {
    const grid = document.getElementById('jogadores-grid');
    const jogadoresFiltrados = filtro === 'todos' 
        ? jogadores 
        : jogadores.filter(j => j.posicao === filtro);
    
    grid.innerHTML = jogadoresFiltrados.map((j, index) => {
        const card = criarCardJogador(j);
        return card.replace('class="jogador-card"', `class="jogador-card" style="animation-delay: ${index * 0.05}s"`);
    }).join('');
    
    console.log(`A mostrar ${jogadoresFiltrados.length} jogador(es)`);
}

// Filtros
document.addEventListener('DOMContentLoaded', () => {
    renderizarJogadores();
    
    const botoes = document.querySelectorAll('.filtro-btn');
    botoes.forEach(botao => {
        botao.addEventListener('click', () => {
            botoes.forEach(b => b.classList.remove('active'));
            botao.classList.add('active');
            
            const posicao = botao.getAttribute('data-posicao');
            renderizarJogadores(posicao);
        });
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 2px 20px rgba(0,51,102,0.4)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
    }
});

console.log('🐉 FC Porto App - Plantel 2025/2026 (Atualizado com fotos)');
console.log('Total de jogadores: ' + jogadores.length);
