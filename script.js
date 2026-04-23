/**
 * ExploraTur – script.js
 * Funcionalidades: tema, menu mobile, scroll suave, carrossel,
 * filtros, busca, FAQ, voltar ao topo, form contato, newsletter, ver mais.
 */

document.addEventListener('DOMContentLoaded', () => {

    // ── 1. TEMA ESCURO / CLARO ──────────────────────────────────
    const btnTema = document.getElementById('theme-toggle');
    if (btnTema) {
        const html  = document.documentElement;
        const icone = btnTema.querySelector('i');
        btnTema.addEventListener('click', () => {
            const escuro = html.getAttribute('data-theme') === 'dark';
            html.setAttribute('data-theme', escuro ? 'light' : 'dark');
            icone.classList.toggle('fa-moon', escuro);
            icone.classList.toggle('fa-sun', !escuro);
            btnTema.setAttribute('aria-label', escuro ? 'Ativar modo escuro' : 'Ativar modo claro');
        });
    }

    // ── 2. MENU HAMBÚRGUER ──────────────────────────────────────
    const hamburger = document.querySelector('.hamburger');
    const navMenu   = document.querySelector('.nav-menu');
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            const aberto = navMenu.classList.toggle('aberto');
            hamburger.setAttribute('aria-expanded', String(aberto));
        });
        navMenu.querySelectorAll('a').forEach(link =>
            link.addEventListener('click', () => {
                navMenu.classList.remove('aberto');
                hamburger.setAttribute('aria-expanded', 'false');
            })
        );
    }   
    
    // ── 2.1. BOTÃO LOGIN/ ALERT ───────────────────────────────────────
    const btnLogin = document.querySelector('.btn-login');
    const customAlert = document.getElementById('custom-alert');
    const customAlertText = document.getElementById('custom-alert-text');
    const customAlertClose = document.getElementById('custom-alert-close');
    const botoesVerMais = document.querySelectorAll('.btn-ver-mais');

    function abrirAlerta(mensagem) {
        if (!customAlert || !customAlertText) return;

        customAlertText.textContent = mensagem;
        customAlert.removeAttribute('hidden');
    }

    function fecharAlerta() {
        if (!customAlert) return;

        customAlert.setAttribute('hidden', '');
    }

    if (btnLogin) {
        btnLogin.addEventListener('click', () => {
            abrirAlerta('Em breve: funcionalidade de login. (Funcionalidade meramente ilustrativa)');
        });
    }

    botoesVerMais.forEach(botao => {
        botao.addEventListener('click', () => {
            const titulo = botao.closest('.card')?.querySelector('h3')?.textContent || 'este item';

            abrirAlerta(`Em breve: detalhes para ${titulo}. (Funcionalidade meramente ilustrativa)`);
        });
    });

    if (customAlertClose) {
        customAlertClose.addEventListener('click', fecharAlerta);
    }

    if (customAlert) {
        customAlert.addEventListener('click', e => {
            if (e.target === customAlert) {
                fecharAlerta();
            }
        });
    }

    // ── 3. SCROLL SUAVE ─────────────────────────────────────────
    const alturaHeader = () => document.querySelector('.header')?.offsetHeight ?? 0;
    document.querySelectorAll('a[href^="#"]').forEach(link =>
        link.addEventListener('click', e => {
            const href = link.getAttribute('href');
            if (!href || href === '#') return;
            const alvo = document.querySelector(href);
            if (!alvo) return;
            e.preventDefault();
            window.scrollTo({ top: alvo.getBoundingClientRect().top + window.scrollY - alturaHeader() - 8, behavior: 'smooth' });
        })
    );

    // ── 4. CARROSSEL ────────────────────────────────────────────
    const SCROLL_PX = 320;
    document.querySelectorAll('.carousel-wrapper').forEach(wrapper => {
        const container = wrapper.querySelector('.carousel-container');
        const prev      = wrapper.querySelector('.prev-btn');
        const next      = wrapper.querySelector('.next-btn');
        if (!container || !prev || !next) return;
        prev.addEventListener('click', () => container.scrollBy({ left: -SCROLL_PX, behavior: 'smooth' }));
        next.addEventListener('click', () => container.scrollBy({ left:  SCROLL_PX, behavior: 'smooth' }));
    });

    // ── 5. FILTROS ──────────────────────────────────────────────
    const filterBtns = document.querySelectorAll('.filter-btn');
    const filtroCategoria = document.getElementById('filtroCategoria');
    const filterForm = document.querySelector('.filter-form');

    function resetarFiltros() {
        filterBtns.forEach(b => {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
        });

        const todos = document.querySelector('.filter-btn[data-filter="todos"]');
        if (todos) {
            todos.classList.add('active');
            todos.setAttribute('aria-pressed', 'true');
        }

        if (filtroCategoria) {
            filtroCategoria.value = 'todos';
        }
    }

    function verificarSemResultados() {
    const msgEl = document.getElementById('msg-sem-resultados');
    const contagemEl = document.getElementById('resultado-contagem');

    if (!msgEl || !contagemEl) return;

    const visiveis = [...document.querySelectorAll('.searchable-card')]
        .filter(card => card.style.display !== 'none').length;

    if (visiveis === 0) {
        msgEl.removeAttribute('hidden');
        contagemEl.setAttribute('hidden', '');
        contagemEl.textContent = '';
    } else {
        msgEl.setAttribute('hidden', '');
        contagemEl.removeAttribute('hidden');
        contagemEl.textContent = visiveis === 1
            ? '1 resultado encontrado'
            : `${visiveis} resultados encontrados`;
            
            atualizarAbasPorTipo();
    }
}

    function aplicarFiltroCategoria(filtro) {
        document.querySelectorAll('.searchable-card').forEach(card => {
            const categoria = (card.getAttribute('data-category') || '').toLowerCase();
            const corresponde = filtro === 'todos' || categoria.includes(filtro.toLowerCase());

            card.style.display = corresponde ? 'flex' : 'none';
        });

        verificarSemResultados();
    }

    function atualizarBotoesFiltroAtivo(filtroAtivo) {
        filterBtns.forEach(btn => {
            const ehAtivo = btn.getAttribute('data-filter') === filtroAtivo;
            btn.classList.toggle('active', ehAtivo);
            btn.setAttribute('aria-pressed', String(ehAtivo));
        });
    }

    if (filterBtns.length) {
        filterBtns.forEach(btn =>
            btn.addEventListener('click', () => {
                const filtro = btn.getAttribute('data-filter') || 'todos';

                atualizarBotoesFiltroAtivo(filtro);

                if (filtroCategoria) {
                    filtroCategoria.value = filtro;
                }

                aplicarFiltroCategoria(filtro);
            })
        );
    }

    if (filterForm && filtroCategoria) {
    filterForm.addEventListener('submit', e => {
        e.preventDefault();

        resetarFiltros();

        document.querySelectorAll('.searchable-card').forEach(card => {
            card.style.display = 'flex';
        });

        verificarSemResultados();
        atualizarAbasPorTipo();
    });
}

    if (filtroCategoria) {
    filtroCategoria.addEventListener('change', () => {
        const filtro = filtroCategoria.value;

        filterBtns.forEach(btn => {
            const ehAtivo = btn.getAttribute('data-filter') === filtro;
            btn.classList.toggle('active', ehAtivo);
            btn.setAttribute('aria-pressed', String(ehAtivo));
        });

        document.querySelectorAll('.searchable-card').forEach(card => {
            const categoria = (card.getAttribute('data-category') || '').toLowerCase();
            card.style.display = (filtro === 'todos' || categoria.includes(filtro.toLowerCase()))
                ? 'flex'
                : 'none';
        });

        verificarSemResultados();
    }); }
    
    function atualizarAbasPorTipo() {
    const botoesTipo = document.querySelectorAll('.tipo-btn');

    botoesTipo.forEach(botao => {
        const tipo = (botao.getAttribute('data-tipo') || '').toLowerCase();

        const quantidade = [...document.querySelectorAll('.searchable-card')]
            .filter(card => {
                const visivel = card.style.display !== 'none';
                const cardTipo = (card.getAttribute('data-type') || '').toLowerCase();

                return visivel && cardTipo === tipo;
            }).length;

        botao.hidden = quantidade === 0;
    });
}

    function atualizarAbasPorTipo() {
    const tipos = ['destino', 'roteiro', 'restaurante'];

    tipos.forEach(tipo => {
        const quantidade = [...document.querySelectorAll('.searchable-card')]
            .filter(card => {
                const visivel = card.style.display !== 'none';
                const cardTipo = (card.getAttribute('data-type') || '').toLowerCase();
                return visivel && cardTipo === tipo;
            }).length;

        document.querySelectorAll(`.tipo-btn[data-tipo="${tipo}"]`).forEach(botao => {
            botao.hidden = quantidade === 0;
        });

        const secao =
            tipo === 'destino' ? document.getElementById('destinos') :
            tipo === 'roteiro' ? document.getElementById('roteiros') :
            tipo === 'restaurante' ? document.getElementById('restaurantes') :
            null;

        if (secao) {
            secao.hidden = quantidade === 0;
        }
    });
}

    

    // ── 6. BUSCA EM TEMPO REAL ──────────────────────────────────
    const inputBusca = document.getElementById('searchInput');
    if (inputBusca) {
        const termoEl  = document.getElementById('termo-buscado');
        const btnLimpar = document.getElementById('btn-limpar-busca');

        function executarBusca() {
            const termo = inputBusca.value.trim().toLowerCase();
            resetarFiltros();
            document.querySelectorAll('.searchable-card').forEach(card => {
                card.style.display = (!termo || card.getAttribute('data-search').toLowerCase().includes(termo)) ? 'flex' : 'none';
            });
            if (termoEl) termoEl.textContent = termo;
            verificarSemResultados();
        }

        inputBusca.addEventListener('input', () => {
            btnLimpar.hidden = inputBusca.value.trim() === '';
        });

        inputBusca.addEventListener('input', executarBusca);
        inputBusca.addEventListener('keydown', e => e.key === 'Enter' && executarBusca());
        document.getElementById('btnExplorar')?.addEventListener('click', executarBusca);
        btnLimpar?.addEventListener('click', () => { inputBusca.value = ''; executarBusca(); inputBusca.focus(); });
    }

    // ── 7. FAQ ──────────────────────────────────────────────────
    const faqBtns = document.querySelectorAll('.faq-question');
    if (faqBtns.length) {
        function fecharTodosFAQ() {
            document.querySelectorAll('.faq-item').forEach(item => {
                const btn    = item.querySelector('.faq-question');
                const painel = item.querySelector('.faq-answer');
                if (btn && painel) { item.classList.remove('ativo'); btn.setAttribute('aria-expanded', 'false'); painel.setAttribute('hidden', ''); }
            });
        }

        faqBtns.forEach(btn =>
            btn.addEventListener('click', () => {
                const aberto = btn.getAttribute('aria-expanded') === 'true';
                const item   = btn.closest('.faq-item');
                const painel = document.getElementById(btn.getAttribute('aria-controls'));
                fecharTodosFAQ();
                if (!aberto) { item.classList.add('ativo'); btn.setAttribute('aria-expanded', 'true'); painel.removeAttribute('hidden'); }
            })
        );
    }

    // ── 8. VOLTAR AO TOPO ───────────────────────────────────────
    const btnTopo = document.getElementById('back-to-top');
    if (btnTopo) {
        window.addEventListener('scroll', () => btnTopo.classList.toggle('show', window.scrollY > 300), { passive: true });
        btnTopo.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }

    // ── 9. FORMULÁRIO DE CONTATO ────────────────────────────────
    const formContato = document.getElementById('formContato');
    if (formContato) {
        const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const regras = [
            { id: 'contatoNome',     erroId: 'erro-nome',     validar: v => v.trim().length >= 3,  msg: 'Informe seu nome completo (mínimo 3 caracteres).' },
            { id: 'contatoEmail',    erroId: 'erro-email',    validar: v => EMAIL_RE.test(v.trim()), msg: 'Informe um e-mail válido (ex: nome@dominio.com).' },
            { id: 'contatoAssunto',  erroId: 'erro-assunto',  validar: v => v !== '',              msg: 'Selecione um assunto para continuar.' },
            { id: 'contatoMensagem', erroId: 'erro-mensagem', validar: v => v.trim().length >= 10, msg: 'A mensagem deve ter pelo menos 10 caracteres.' },
        ];

        function limparErroCampo(campo) {
            campo.classList.remove('campo-invalido');
            const span = document.getElementById(campo.getAttribute('aria-describedby'));
            if (span) span.textContent = '';
        }

        function validar() {
            let valido = true;
            regras.forEach(({ id, erroId, validar, msg }) => {
                const campo = document.getElementById(id);
                const span  = document.getElementById(erroId);
                if (!campo || !span) return;
                if (validar(campo.value)) {
                    campo.classList.remove('campo-invalido');
                    span.textContent = '';
                } else {
                    campo.classList.add('campo-invalido');
                    span.textContent = msg;
                    if (valido) campo.focus();
                    valido = false;
                }
            });
            return valido;
        }

        formContato.querySelectorAll('input, select, textarea').forEach(c => {
            c.addEventListener('input',  () => limparErroCampo(c));
            c.addEventListener('change', () => limparErroCampo(c));
        });

        formContato.addEventListener('submit', e => {
            e.preventDefault();
            if (!validar()) return;
            const msgEl = document.getElementById('form-sucesso');
            formContato.reset();
            formContato.querySelectorAll('.campo-invalido').forEach(c => c.classList.remove('campo-invalido'));
            regras.forEach(({ erroId }) => { const s = document.getElementById(erroId); if (s) s.textContent = ''; });
            if (msgEl) { msgEl.removeAttribute('hidden'); setTimeout(() => msgEl.setAttribute('hidden', ''), 7000); }
        });
    }

    // ── 10. NEWSLETTER ──────────────────────────────────────────
    const formNL = document.getElementById('formNewsletter');
    if (formNL) {
        const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        formNL.addEventListener('submit', e => {
            e.preventDefault();
            const emailEl = document.getElementById('newsletterEmail');
            if (!EMAIL_RE.test(emailEl?.value.trim() ?? '')) { emailEl?.focus(); emailEl?.setAttribute('aria-invalid', 'true'); return; }
            emailEl.setAttribute('aria-invalid', 'false');
            formNL.reset();
            const msgEl = document.getElementById('newsletter-sucesso');
            if (msgEl) { msgEl.removeAttribute('hidden'); setTimeout(() => msgEl.setAttribute('hidden', ''), 6000); }
        });
    }

   

});