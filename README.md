# FC Porto - Plantel 2025/2026

Aplicação web interativa com informações atualizadas sobre o plantel do FC Porto para a época 2025/2026.

## 🐉 Funcionalidades

- 📋 Plantel atualizado com jogadores de 2025/2026
- 🔍 Filtros por posição (Guarda-Redes, Defesas, Médios, Avançados)
- 🖼️ Suporte para fotos dos jogadores
- ⚽ Informações das competições
- 📊 Dados do clube e staff técnico
- 📱 Design responsivo (mobile-friendly)

## 📁 Estrutura

```
fc-porto-app/
├── index.html      # Página principal
├── style.css       # Estilos e design
├── app.js          # Funcionalidade interativa
├── fotos/          # Pasta para fotos dos jogadores (adicionar)
└── README.md       # Documentação
```

## 🖼️ Como Adicionar Fotos

### Opção 1: URLs externas (recomendado)
No ficheiro `app.js`, atualiza o campo `foto` para cada jogador:
```javascript
{ 
  nome: "Diogo Costa", 
  foto: "https://img.fcporto.pt/players/diogo-costa.png"
}
```

### Opção 2: Ficheiros locais
1. Cria pasta `fotos/` na mesma diretoria
2. Coloca as fotos com nome: `diogo-costa.jpg`, `otavio.jpg`, etc.
3. Atualiza no app.js:
```javascript
{ 
  nome: "Diogo Costa", 
  foto: "fotos/diogo-costa.jpg" 
}
```

### Opção 3: Usar API/Scraper
Para obter fotos automaticamente:
- Transfermarkt
- Site oficial do FC Porto
- Zerozero

## ⚠️ Notas de Atualização (Fevereiro 2026)

**Jogadores Removidos:**
- Galeno (transferido para Al-Ahli)
- Evanilson (transferido para Bournemouth)
- Toni Martínez (transferido)

**Novos:**
- Jorge Sánchez (lateral direito)
- Samu Aghehowa (avançado)

**Correções de Posição:**
- Marko Grujić é médio defensivo (não médio ofensivo)
- Rúben Dias é médio ofensivo/extremo
- Gonçalo Borges é extremo (não ponta-de-lança)

## 🎨 Cores

- Azul FC Porto: #003366
- Azul Claro: #0055AA
- Branco: #FFFFFF

## 🚀 Como Usar

1. Abrir `index.html` no browser
2. Clicar nos filtros para ver jogadores por posição
3. Scroll suave entre secções

---

**Atualizado em:** Fevereiro 2026
**Jogadores na app:** 24
