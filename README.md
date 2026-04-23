# ExploraTur – Guia Turístico 🌍

Projeto acadêmico desenvolvido para a disciplina de **Programação Front-End** do curso de Análise e Desenvolvimento de Sistemas — UniCesumar.

---

## 📋 Descrição do Site

**ExploraTur** é um guia turístico interativo e responsivo que permite ao usuário explorar destinos, roteiros de viagem, restaurantes, dicas para viajantes e informações sobre viagens internacionais.

O site oferece uma experiência visual agradável com suporte a **modo escuro**, **busca em tempo real**, **filtros de categoria**, **FAQ acessível** e um **formulário de contato com validação completa**.

---

## ✨ Funcionalidades Implementadas

| # | Funcionalidade | Descrição |
|---|---|---|
| 1 | **Modo escuro / claro** | Alterna o tema da página entre claro e escuro, atualizando também o ícone e o atributo `aria-label` do botão. |
| 2 | **Menu hambúrguer responsivo** | Controla a navegação mobile com abertura e fechamento do menu, além de atualizar o atributo `aria-expanded` para acessibilidade. |
| 3 | **Alerta customizado** | Exibe mensagens simuladas em um alerta/modal simples, com abertura, fechamento pelo botão e fechamento ao clicar fora da caixa. |
| 4 | **Scroll suave** | Realiza rolagem suave até seções internas da página, compensando a altura do header fixo. |
| 5 | **Carrossel horizontal** | Permite navegar horizontalmente pelos cards de destinos, roteiros, restaurantes e dicas usando botões de anterior e próximo. |
| 6 | **Filtros por categoria** | Filtra os cards por categorias como praias, cidades e aventura, mantendo sincronização entre botões, select e `aria-pressed`. |
| 7 | **Busca em tempo real** | Filtra os cards enquanto o usuário digita, permite buscar também por botão/Enter, exibe mensagem de “sem resultados”, mostra a contagem de resultados encontrados e habilita o botão de limpar busca. |
| 8 | **Controle de exibição por tipo** | Oculta ou exibe abas/seções como destinos, roteiros e restaurantes de acordo com a quantidade de resultados visíveis após busca ou filtro. |
| 9 | **FAQ acessível** | Exibe apenas uma resposta por vez, controlando `aria-expanded`, `aria-controls`, `hidden` e o estado visual do item ativo. |
| 10 | **Voltar ao topo** | Mostra um botão flutuante após determinada rolagem da página e realiza retorno suave ao topo ao ser clicado. |
| 11 | **Formulário de contato com validação** | Valida nome, e-mail, assunto e mensagem, exibe erros por campo, destaca campos inválidos e mostra confirmação de envio. |
| 12 | **Newsletter com validação** | Valida o e-mail informado, marca o campo como inválido quando necessário e exibe confirmação inline após envio bem-sucedido. |
| 13 | **Botões “Ver Mais” / Detalhes** | Botões simulados que identificam dinamicamente o item clicado e exibem uma mensagem contextual no alerta customizado. |
| 14 | **Botão Login simulado** | Exibe uma mensagem ilustrativa de funcionalidade futura usando o mesmo alerta customizado do sistema. |

---

## 🛠 Tecnologias Utilizadas

- **HTML5** — Estrutura semântica: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- **CSS3** — Variáveis CSS, Flexbox, Grid, Media Queries, pseudo-classes (`:hover`, `:focus-visible`), animações (`@keyframes`)
- **JavaScript puro** — Sem frameworks; código organizado em funções nomeadas
- **Font Awesome 6** — Ícones via CDN
- **Google Fonts (Poppins)** — Tipografia via CDN

> ⚠️ Nenhum framework JavaScript (React, Angular, Vue.js etc.) foi utilizado.

---

## 📁 Estrutura de Arquivos

```
exploratur/
├── index.html      # Estrutura HTML semântica
├── style.css       # Folha de estilos principal
├── script.js       # JavaScript com todas as funcionalidades
└── README.md       # Esta documentação
```

---

## ▶️ Como Executar o Projeto

### Opção 1 — Abrir localmente
1. Faça o download ou clone o repositório
2. Abra o arquivo `index.html` diretamente no navegador (Chrome, Firefox, Edge etc.)

### Opção 2 — GitHub Pages
1. Suba os arquivos para um repositório público no GitHub
2. Acesse **Settings → Pages → Branch: main → Pasta: / (root) → Save**
3. Aguarde alguns minutos e acesse o link gerado

### Opção 3 — Live Server (VS Code)
1. Instale a extensão **Live Server**
2. Clique com o botão direito em `index.html`
3. Selecione **"Open with Live Server"**

---

## ♿ Acessibilidade

- Atributos `aria-label`, `aria-expanded`, `aria-controls`, `aria-required`, `aria-describedby`, `aria-live` e `role` em todos os elementos interativos
- `alt` descritivo em todas as imagens
- `:focus-visible` global para navegação por teclado
- Classe `.sr-only` para conteúdo visível apenas a leitores de tela
- Contraste adequado em ambos os temas (claro e escuro)
- Semântica de headings respeitada em todas as seções

---

## 📱 Breakpoints de Responsividade

| Breakpoint | Dispositivo alvo |
|---|---|
| > 1024 px | Desktop |
| ≤ 1024 px | Tablet — layout em coluna única no contato; carrossel sem botões |
| ≤ 768 px | Mobile — menu hambúrguer; newsletter em coluna; hero sem parallax |
| ≤ 480 px | Mobile pequeno — search box em coluna; padding reduzido |

---

## 💻 Informações Acadêmicas

- **Disciplina:** Programação Front-End
- **Professor:** José Carlos Domingues Flores
- **Curso:** Análise e Desenvolvimento de Sistemas — UniCesumar
- **Prazo de entrega:** 05 de abril de 2026
- **E-mail de entrega:** jose.flores@unicesumar.edu.br
- **Assunto do e-mail:** `ADS3B-PFE-Avaliação 1o Bimestre-Trabalho Prático 1`

## 👥 Integrantes do Grupo
* [Daniela da Silva Ferreira / RA: 25356593-2]
* [Fernando Araújo Alvim / RA: 25363460-2]
* [Francisco Sanches Marques / RA: 25340301-2]
* [Laura Almeida Coelho / RA: 25178564-2]
* [Leonardo Rygielski da Silva / RA: 25147199-2]
* [Sara Kerstin Miguel / RA: 25363563-2]
* [Savyo Lima Paixão / RA: 25247901-2]