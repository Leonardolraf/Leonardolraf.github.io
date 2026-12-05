/* ==========================================================================
   PORTFÓLIO — Leonardo Rodrigues
   Comportamento da página: idioma, renderização a partir de SITE_DATA,
   animações de entrada e navegação.
   --------------------------------------------------------------------------
   Depende de assets/js/data.js (window.SITE_DATA), carregado ANTES deste
   arquivo. Sem dependências externas.

   ÍNDICE
   01. Estado, atalhos e utilitários
   02. Ícones (SVG inline)
   03. Internacionalização (data-i18n / data-i18n-attr)
   04. Renderização das grades
   05. Revelação ao rolar e contadores
   06. Cabeçalho, scrollspy, âncoras e voltar ao topo
   07. Menu mobile
   08. Efeito de digitação
   09. Troca de idioma e arranque
   ========================================================================== */

(function () {
  'use strict';

  /* ========================================================================
     01. ESTADO, ATALHOS E UTILITÁRIOS
     ======================================================================== */

  var CHAVE_IDIOMA = 'lang';           /* mesma chave usada pelo index.html */
  var IDIOMAS = ['pt', 'en'];
  var DADOS = window.SITE_DATA || null;

  /* Ressalvas de honestidade: índices dos destaques que recebem a classe
     .projeto__destaque--ressalva. Nunca são escondidos, apenas marcados. */
  var RESSALVAS = {
    baluarte: [3],
    hortibox: [2]
  };

  var estado = {
    idioma: 'pt',
    menuAberto: false,
    primeiraRenderizacao: true
  };

  function $(seletor, contexto) {
    return (contexto || document).querySelector(seletor);
  }

  function $$(seletor, contexto) {
    return Array.prototype.slice.call((contexto || document).querySelectorAll(seletor));
  }

  function criar(tag, classe, texto) {
    var elemento = document.createElement(tag);
    if (classe) elemento.className = classe;
    if (texto !== undefined && texto !== null) elemento.textContent = String(texto);
    return elemento;
  }

  function avisar(mensagem) {
    if (window.console && typeof window.console.warn === 'function') {
      window.console.warn('[portfólio] ' + mensagem);
    }
  }

  /* Substitui marcadores {chave} — usado por {projeto} e {ano}. */
  function formatar(modelo, valores) {
    if (typeof modelo !== 'string') return '';
    return modelo.replace(/\{(\w+)\}/g, function (inteiro, chave) {
      return Object.prototype.hasOwnProperty.call(valores, chave)
        ? String(valores[chave])
        : inteiro;
    });
  }

  function reduzido() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function uiAtual() {
    return (DADOS && DADOS.ui && DADOS.ui[estado.idioma]) ? DADOS.ui[estado.idioma] : null;
  }

  function rolagemAtual() {
    return window.scrollY || window.pageYOffset || 0;
  }

  /* O CSS define scroll-behavior:smooth no <html>; para um salto seco é
     preciso desligar a propriedade durante a chamada. */
  function rolarSemAnimacao(y) {
    var raiz = document.documentElement;
    var anterior = raiz.style.scrollBehavior;
    raiz.style.scrollBehavior = 'auto';
    window.scrollTo(0, y);
    raiz.style.scrollBehavior = anterior;
  }

  function rolarSuave(y) {
    if (reduzido()) { rolarSemAnimacao(y); return; }
    try {
      window.scrollTo({ top: y, behavior: 'smooth' });
    } catch (erro) {
      window.scrollTo(0, y);
    }
  }

  function alturaCabecalho() {
    var cabecalho = document.getElementById('cabecalho');
    return cabecalho ? cabecalho.offsetHeight : 68;
  }

  /* ========================================================================
     02. ÍCONES
     --------------------------------------------------------------------
     Todos desenhados à mão, viewBox 0 0 24 24, traço em currentColor
     (o CSS define svg { fill:none; stroke:currentColor }).
     Logos de marca preenchidos (github, linkedin) precisam da classe
     .icone-marca, senão o reset os deixa invisíveis.
     ======================================================================== */

  var ICONES = {

    /* --- estatísticas --- */
    repo: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M5 5.2A2.2 2.2 0 0 1 7.2 3H19v14.4"/><path d="M5 5.2v13.2A2.6 2.6 0 0 0 7.6 21H19"/><path d="M19 17.4H7.6a2.6 2.6 0 0 0-2.6 2.6"/><path d="M9 7.4h6"/></svg>',
    rocket: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7c2.5 2 4 5.1 4 8.5v3l-1.9 2H9.9L8 14.2v-3c0-3.4 1.5-6.5 4-8.5Z"/><circle cx="12" cy="9.6" r="1.7"/><path d="M8 12.4 5.7 14.7c-.4.4-.7 1-.7 1.6v2.2l3-1.4"/><path d="M16 12.4l2.3 2.3c.4.4.7 1 .7 1.6v2.2l-3-1.4"/><path d="M10.4 18.3 12 21.4l1.6-3.1"/></svg>',
    graduation: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M2.8 8.6 12 4.4l9.2 4.2L12 12.8 2.8 8.6Z"/><path d="M6.6 10.4v4.4c0 1.7 2.4 3 5.4 3s5.4-1.3 5.4-3v-4.4"/><path d="M20.6 9.3v5.1"/></svg>',
    certificate: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9.2" r="5.4"/><path d="M8.5 13.6 7.3 21.2l4.7-2.4 4.7 2.4-1.2-7.6"/></svg>',

    /* --- trajetória (tipo do item) ---
       'formacao' reaproveita o 'graduation' já cadastrado acima; só a maleta
       é nova. Ambos são ícones de interface: traço, nunca .icone-marca. */
    briefcase: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><rect x="2.8" y="7.2" width="18.4" height="13" rx="2.4"/><path d="M8.6 7.2V5.8a2 2 0 0 1 2-2h2.8a2 2 0 0 1 2 2v1.4"/><path d="M2.8 12.4h18.4"/><rect x="10.2" y="11" width="3.6" height="2.8" rx="1"/></svg>',

    /* --- categorias de habilidade --- */
    layout: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="2.4"/><path d="M3 9.4h18"/><path d="M9.2 9.4v10.1"/></svg>',
    server: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="6.8" rx="2"/><rect x="3" y="13.2" width="18" height="6.8" rx="2"/><path d="M6.8 7.4h.3"/><path d="M6.8 16.6h.3"/><path d="M10.6 7.4h3.2"/><path d="M10.6 16.6h3.2"/></svg>',
    database: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6.2" rx="7" ry="2.9"/><path d="M5 6.2v11.6c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9V6.2"/><path d="M5 12c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9"/></svg>',
    tools: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M15.2 3.4a4.8 4.8 0 0 0-4.5 6.6L3.9 16.8a2.1 2.1 0 0 0 3 3l6.8-6.8a4.8 4.8 0 0 0 5.9-6.5l-2.7 2.7-2.6-.7-.7-2.6 2.7-2.7a4.8 4.8 0 0 0-1.1-.8Z"/></svg>',

    /* --- tecnologias com barra de nível --- */
    typescript: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3.2"/><path d="M6.8 10.2h4.8"/><path d="M9.2 10.2v6.6"/><path d="M18 10.8a2.5 2.5 0 0 0-3.5.2c-.8 1 .2 1.9 1.4 2.4 1.2.5 2.2 1.3 1.5 2.5a2.5 2.5 0 0 1-3.6.4"/></svg>',
    react: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9.6" ry="3.9"/><ellipse cx="12" cy="12" rx="9.6" ry="3.9" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.6" ry="3.9" transform="rotate(120 12 12)"/></svg>',
    'html-css': '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M9.2 7.8 5 12l4.2 4.2"/><path d="M14.8 7.8 19 12l-4.2 4.2"/><path d="M13.2 5.4 10.8 18.6"/></svg>',
    tailwind: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.6c1-2.8 2.8-4.2 5.2-4.2 3.6 0 4 2.6 5.9 3.1 1.2.3 2.3-.1 3.2-1.4"/><path d="M4 17.2c1-2.8 2.8-4.2 5.2-4.2 3.6 0 4 2.6 5.9 3.1 1.2.3 2.3-.1 3.2-1.4"/></svg>',
    node: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2.7 8.2 4.6v9.4L12 21.3l-8.2-4.6V7.3L12 2.7Z"/><path d="M9.6 15.1V9.4l4.8 5.7V9.4"/></svg>',
    nest: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8 4.9 5.6v5.9c0 4.2 2.9 8.1 7.1 9.7 4.2-1.6 7.1-5.5 7.1-9.7V5.6L12 2.8Z"/><circle cx="12" cy="9.4" r="1.1"/><circle cx="9.3" cy="14" r="1.1"/><circle cx="14.7" cy="14" r="1.1"/><path d="m11.1 10.4-.9 2.5"/><path d="m12.9 10.4.9 2.5"/></svg>',
    java: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M4.6 10.2h11.8v4.6a4.6 4.6 0 0 1-4.6 4.6H9.2a4.6 4.6 0 0 1-4.6-4.6v-4.6Z"/><path d="M16.4 11.6H18a2.4 2.4 0 0 1 0 4.8h-1.6"/><path d="M9.4 3.4c-1.2 1.4-1.2 2.5 0 3.8"/><path d="M13.2 3.4c-1.2 1.4-1.2 2.5 0 3.8"/></svg>',
    python: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M11.2 3.2h1.6A3.2 3.2 0 0 1 16 6.4v4H8a3.2 3.2 0 0 0-3.2 3.2v1.6"/><path d="M12.8 20.8h-1.6A3.2 3.2 0 0 1 8 17.6v-4h8a3.2 3.2 0 0 0 3.2-3.2V8.8"/><path d="M11.1 6.4h.2"/><path d="M12.7 17.6h.2"/></svg>',
    postgres: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6.2" rx="7" ry="2.9"/><path d="M5 6.2v11.6c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9V6.2"/><path d="M9.2 12.8h5.6"/></svg>',
    sql: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="15" rx="2.4"/><path d="M3 9.4h18"/><path d="M3 14.6h18"/><path d="M9.2 9.4v10.1"/></svg>',
    supabase: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12.7 2.8 4.5 12.6c-.5.6-.1 1.6.7 1.6H11v6.8c0 .9 1.2 1.3 1.8.6l8.2-9.8c.5-.6.1-1.6-.7-1.6H13V3.4c0-.9-1.2-1.3-1.8-.6Z"/></svg>',
    mysql: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="6.4" rx="7" ry="2.9"/><path d="M5 6.4v7.2c0 1.6 3.1 2.9 7 2.9s7-1.3 7-2.9V6.4"/><path d="M4.6 20c1.2-1.3 2.5-1.3 3.7 0s2.5 1.3 3.7 0 2.5-1.3 3.7 0 2.5 1.3 3.7 0"/></svg>',
    git: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><circle cx="6.2" cy="6.2" r="2.4"/><circle cx="6.2" cy="17.8" r="2.4"/><circle cx="17.8" cy="9" r="2.4"/><path d="M6.2 8.6v6.8"/><path d="M17.8 11.4v.6a5.4 5.4 0 0 1-5.4 5.4H8.6"/></svg>',
    docker: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M3.2 11.6h16.2c.5 2-.3 4-1.9 5.4-1.7 1.5-4.2 2.3-7 2.3-3.5 0-6.1-1.6-7-4.3-.4-1.1-.5-2.3-.3-3.4Z"/><path d="M6.4 11.6V9h2.5v2.6"/><path d="M9.7 11.6V9h2.5v2.6"/><path d="M13 11.6V9h2.5v2.6"/><path d="M9.7 8.2V5.6h2.5v2.6"/><path d="M19.6 9.8c.9-.6 2-.5 2.7.3"/></svg>',
    vercel: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="m12 4.4 8.6 15.2H3.4L12 4.4Z"/></svg>',
    postman: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3 2.6 11.4l7 2.9 2.8 6.9L21 3Z"/><path d="M21 3 9.6 14.3"/></svg>',

    /* --- ícones fixos (não vêm do data.js) --- */
    github: '<svg viewBox="0 0 24 24" class="icone-marca"><path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.69-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.03 11.03 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.05.78 2.12 0 1.53-.01 2.77-.01 3.15 0 .31.21.68.8.56C20.21 21.38 23.5 17.07 23.5 12 23.5 5.73 18.27.5 12 .5Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" class="icone-marca"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3.05 9h3.86v12H3.05V9Zm6.3 0h3.7v1.64h.05c.52-.94 1.79-1.93 3.68-1.93 3.94 0 4.67 2.46 4.67 5.67V21h-3.86v-5.83c0-1.39-.03-3.18-1.98-3.18-1.98 0-2.29 1.51-2.29 3.08V21H9.35V9Z"/></svg>',
    external: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M15.6 3.4h5v5"/><path d="M20.6 3.4 11 13"/><path d="M17.2 13.4V19a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 19V9.9a2.6 2.6 0 0 1 2.6-2.6h5.6"/></svg>',
    construction: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2 17.8 19H6.2L12 3.2Z"/><path d="M9.6 11h4.8"/><path d="M8.3 15h7.4"/><path d="M3.4 19h17.2"/></svg>',
    'arrow-down': '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.2v15.4"/><path d="m5.8 13.4 6.2 6.2 6.2-6.2"/></svg>',
    'arrow-up': '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19.8V4.4"/><path d="M5.8 10.6 12 4.4l6.2 6.2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><path d="m6 6 12 12"/><path d="M18 6 6 18"/></svg>',
    globe: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.4 2.5 3.7 5.6 3.7 9s-1.3 6.5-3.7 9c-2.4-2.5-3.7-5.6-3.7-9S9.6 5.5 12 3Z"/></svg>',

    /* Usado quando a chave pedida não existe: nunca quebra a renderização. */
    fallback: '<svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><circle cx="12" cy="12" r="2.6"/></svg>'
  };

  /* Constrói o elemento <svg> a partir da marcação controlada acima.
     Retorna null apenas se a marcação for inválida. */
  function criarIcone(chave, classes) {
    var marcacao = Object.prototype.hasOwnProperty.call(ICONES, chave)
      ? ICONES[chave]
      : null;

    if (!marcacao) {
      avisar('ícone sem SVG cadastrado: "' + chave + '" — usando o genérico.');
      marcacao = ICONES.fallback;
    }

    var molde = document.createElement('div');
    molde.innerHTML = marcacao;           /* markup nosso, não vem de dados */
    var svg = molde.firstElementChild;
    if (!svg) return null;

    if (classes) {
      /* Preserva .icone-marca quando ela já vem embutida no SVG. */
      var atual = svg.getAttribute('class');
      svg.setAttribute('class', atual ? atual + ' ' + classes : classes);
    }
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    return svg;
  }

  function anexarIcone(pai, chave, classes) {
    var svg = criarIcone(chave, classes);
    if (pai && svg) pai.appendChild(svg);
    return svg;
  }

  /* ========================================================================
     03. INTERNACIONALIZAÇÃO
     --------------------------------------------------------------------
     data-i18n="chave"                 -> textContent
     data-i18n-attr="atributo:chave"   -> setAttribute (pares separados por |)
     Nenhuma chave de ui contém markup, então nunca usamos innerHTML aqui.
     ======================================================================== */

  function aplicarTextos(ui) {
    var ano = String(new Date().getFullYear());

    $$('[data-i18n]').forEach(function (elemento) {
      var chave = elemento.getAttribute('data-i18n');
      var valor = ui[chave];

      if (valor === undefined) {
        avisar('chave de texto ausente no idioma "' + estado.idioma + '": ' + chave);
        return;
      }
      /* heroCode é um array de referência — não é escrito na página. */
      if (typeof valor !== 'string') return;

      elemento.textContent = formatar(valor, { ano: ano });
    });
  }

  function aplicarAtributos(ui) {
    $$('[data-i18n-attr]').forEach(function (elemento) {
      var pares = (elemento.getAttribute('data-i18n-attr') || '').split('|');

      pares.forEach(function (par) {
        var corte = par.indexOf(':');           /* só o PRIMEIRO ':' separa */
        if (corte < 0) return;

        var atributo = par.slice(0, corte).trim();
        var chave = par.slice(corte + 1).trim();
        var valor = ui[chave];

        if (!atributo) return;
        if (typeof valor !== 'string') {
          avisar('chave de atributo ausente: ' + chave);
          return;
        }
        elemento.setAttribute(atributo, valor);
      });
    });
  }

  /* Único meta sem data-i18n-attr: o locale do Open Graph. */
  function aplicarLocale(idioma) {
    var meta = document.getElementById('og-locale');
    if (meta) meta.setAttribute('content', idioma === 'en' ? 'en_US' : 'pt_BR');
  }

  function aplicarSeletorIdioma(ui, idioma) {
    $$('[data-idioma-opcao]').forEach(function (botao) {
      var ativo = botao.getAttribute('data-idioma-opcao') === idioma;

      botao.classList.toggle('ativo', ativo);
      botao.setAttribute('aria-pressed', ativo ? 'true' : 'false');

      if (!ui) return;
      /* O rótulo "PT"/"EN" é estático; quem explica a ação é o botão inativo. */
      if (ativo) {
        botao.removeAttribute('aria-label');
        botao.removeAttribute('title');
      } else {
        botao.setAttribute('aria-label', ui.idiomaAlternar);
        botao.setAttribute('title', ui.idiomaAlternar);
      }
    });
  }

  function aplicarSobre(idioma) {
    var paragrafo = document.getElementById('sobre-texto');
    if (!paragrafo) { avisar('#sobre-texto não encontrado.'); return; }
    if (!DADOS || !DADOS.sobre) return;
    paragrafo.textContent = DADOS.sobre[idioma] || DADOS.sobre.pt || '';
  }

  /* ========================================================================
     04. RENDERIZAÇÃO DAS GRADES
     ======================================================================== */

  var contadores = [];   /* números das estatísticas, para animar depois */

  function pegarContainer(id) {
    var alvo = document.getElementById(id);
    if (!alvo) avisar('#' + id + ' não encontrado — a seção fica vazia.');
    return alvo;
  }

  function limpar(elemento) {
    while (elemento.firstChild) elemento.removeChild(elemento.firstChild);
  }

  /* --- 04.1 Estatísticas ------------------------------------------------ */

  function renderizarStats(ui, idioma) {
    var container = pegarContainer('grade-stats');
    if (!container || !DADOS || !Array.isArray(DADOS.stats)) return;

    limpar(container);
    contadores = [];

    DADOS.stats.forEach(function (stat, indice) {
      var card = criar('div', 'estatistica revelar');
      card.style.setProperty('--delay', (indice * 70) + 'ms');

      /* valorEn só existe nos stats cuja grafia muda entre os idiomas. */
      var bruto = (idioma === 'en' && stat.valorEn) ? stat.valorEn : stat.valor;
      /* "naoAnimar" marca o stat cujo valor NÃO é um número para contar.
         Sem este guarda, "2026.2" casaria com a regex abaixo e viraria um
         contador de 0 a 2026 com ".2" estilizado como sufixo. Com partes
         null, o else escreve o texto inteiro e o stat fica fora de
         "contadores" — nada mais precisa mudar em prepararContadores. */
      var partes = stat.naoAnimar ? null : /^(\d+)(.*)$/.exec(String(bruto));

      var numero = criar('span', 'estatistica__numero');

      if (partes) {
        var noTexto = document.createTextNode(partes[1]);
        numero.appendChild(noTexto);
        if (partes[2]) numero.appendChild(criar('span', 'estatistica__sufixo', partes[2]));
        contadores.push({ elemento: numero, no: noTexto, alvo: parseInt(partes[1], 10) });
      } else {
        numero.textContent = String(bruto);
      }

      card.appendChild(numero);
      card.appendChild(criar('span', 'estatistica__rotulo', stat[idioma] || stat.pt || ''));
      container.appendChild(card);
    });
  }

  /* --- 04.2 Trajetória (linha do tempo) ---------------------------------
     Todo campo de texto de SITE_DATA.trajetoria é um objeto { pt, en }, então
     o acessor é sempre o mesmo — não há caso especial por idioma.
     Dois pontos do contrato que o render precisa respeitar:
       - desc pode ser null (a vaga da SR/PF ainda não tem atividades
         informadas): nesse caso o parágrafo não é criado;
       - tags pode vir vazia: nesse caso a lista não é criada.
     Nada de placeholder na tela para esses dois casos. ---------------------- */

  /* Ícone e chave de rótulo por tipo de item. */
  var TRAJETORIA_TIPOS = {
    experiencia: { icone: 'briefcase', rotulo: 'trajetoriaTipoExperiencia' },
    formacao: { icone: 'graduation', rotulo: 'trajetoriaTipoFormacao' }
  };

  function textoTrajetoria(campo, idioma) {
    if (!campo) return '';
    return campo[idioma] || campo.pt || '';
  }

  function renderizarTrajetoria(ui, idioma) {
    var container = pegarContainer('grade-trajetoria');
    if (!container) return;

    if (!DADOS || !Array.isArray(DADOS.trajetoria)) {
      avisar('SITE_DATA.trajetoria ausente — a linha do tempo fica vazia.');
      return;
    }

    limpar(container);

    DADOS.trajetoria.forEach(function (item, indice) {
      var tipo = TRAJETORIA_TIPOS[item.tipo];
      if (!tipo) {
        avisar('tipo de trajetória desconhecido: "' + item.tipo + '" — usando experiência.');
        tipo = TRAJETORIA_TIPOS.experiencia;
      }

      var linha = criar('li', 'linha-tempo__item revelar');
      linha.style.setProperty('--delay', (indice * 90) + 'ms');
      /* Mais de um item pode ser "atual": ele estuda e trabalha ao mesmo
         tempo. Nada aqui pressupõe destaque único. */
      if (item.atual) linha.classList.add('linha-tempo__item--atual');

      /* O marcador é decorativo: o tipo também vai em texto no cartão, então
         a informação nunca depende só do ícone. */
      var marcador = criar('span', 'linha-tempo__marcador');
      marcador.setAttribute('aria-hidden', 'true');
      anexarIcone(marcador, tipo.icone);
      linha.appendChild(marcador);

      var cartao = criar('article', 'linha-tempo__cartao');
      var idTitulo = 'trajetoria-' + item.id + '-titulo';
      cartao.setAttribute('aria-labelledby', idTitulo);

      var topo = criar('div', 'linha-tempo__topo');
      topo.appendChild(criar('span', 'linha-tempo__tipo', ui ? ui[tipo.rotulo] : ''));
      /* O período vem JÁ formatado do data.js — aqui nunca se monta data. */
      topo.appendChild(criar('span', 'linha-tempo__periodo', textoTrajetoria(item.periodo, idioma)));
      if (item.atual) {
        topo.appendChild(criar('span', 'linha-tempo__selo', ui ? ui.trajetoriaAtual : ''));
      }
      cartao.appendChild(topo);

      var cargo = criar('h3', 'linha-tempo__cargo', textoTrajetoria(item.cargo, idioma));
      cargo.id = idTitulo;
      cartao.appendChild(cargo);

      cartao.appendChild(criar('p', 'linha-tempo__org', textoTrajetoria(item.org, idioma)));

      var descricao = item.desc ? textoTrajetoria(item.desc, idioma) : '';
      if (descricao) cartao.appendChild(criar('p', 'linha-tempo__desc', descricao));

      var tags = [];
      if (item.tags) {
        var brutas = item.tags[idioma] || item.tags.pt;
        if (Array.isArray(brutas)) tags = brutas;
      }
      if (tags.length) {
        /* Sem aria-label: estas tags são atividades, não stack de tecnologia,
           e não existe chave de ui para elas — melhor lista sem nome do que
           lista com nome errado. */
        var lista = criar('ul', 'lista-tags linha-tempo__tags');
        tags.forEach(function (rotulo) {
          lista.appendChild(criar('li', 'tag', rotulo));
        });
        cartao.appendChild(lista);
      }

      linha.appendChild(cartao);
      container.appendChild(linha);
    });
  }

  /* --- 04.3 Habilidades ------------------------------------------------- */

  function criarBarraSkill(skill, ui, ordem) {
    var item = criar('div', 'skill');

    var topo = criar('div', 'skill__topo');
    var nome = criar('span', 'skill__nome');
    var caixaIcone = criar('span', 'skill__icone');
    caixaIcone.setAttribute('aria-hidden', 'true');
    anexarIcone(caixaIcone, skill.icone);
    nome.appendChild(caixaIcone);
    nome.appendChild(document.createTextNode(skill.nome));
    topo.appendChild(nome);

    /* O número aparece na barra (role="img"); aqui ele é só visual. */
    var valor = criar('span', 'skill__valor', skill.nivel + '%');
    valor.setAttribute('aria-hidden', 'true');
    topo.appendChild(valor);
    item.appendChild(topo);

    var trilho = criar('div', 'skill__trilho');
    trilho.setAttribute('role', 'img');
    trilho.setAttribute('aria-label', (ui ? ui.skillsNivelLegenda + ': ' : '') + skill.nivel + '%');

    var preenchimento = criar('span', 'skill__preenchimento');
    /* O "%" precisa ser concatenado: o data.js guarda 85 como número. */
    preenchimento.style.setProperty('--nivel', skill.nivel + '%');
    preenchimento.style.setProperty('--delay', (80 + ordem * 90) + 'ms');
    trilho.appendChild(preenchimento);

    item.appendChild(trilho);
    return item;
  }

  function renderizarSkills(ui, idioma) {
    var container = pegarContainer('grade-skills');
    if (!container || !DADOS || !Array.isArray(DADOS.skills)) return;

    limpar(container);

    DADOS.skills.forEach(function (categoria, indice) {
      /* .revelar aqui é obrigatório: .visivel no ancestral é o gatilho que
         preenche as barras (.skill__preenchimento). */
      var card = criar('article', 'categoria-skill revelar');
      card.style.setProperty('--delay', (indice * 80) + 'ms');

      var idTitulo = 'skill-' + categoria.id + '-titulo';
      card.setAttribute('aria-labelledby', idTitulo);

      var topo = criar('div', 'categoria-skill__topo');
      var caixaIcone = criar('span', 'categoria-skill__icone');
      caixaIcone.setAttribute('aria-hidden', 'true');
      anexarIcone(caixaIcone, categoria.icone);
      topo.appendChild(caixaIcone);

      var titulo = criar('h3', 'categoria-skill__titulo', categoria[idioma] || categoria.pt || '');
      titulo.id = idTitulo;
      topo.appendChild(titulo);
      card.appendChild(topo);

      var lista = criar('div', 'lista-niveis');
      (categoria.comBarra || []).forEach(function (skill, ordem) {
        lista.appendChild(criarBarraSkill(skill, ui, ordem));
      });
      card.appendChild(lista);

      if (categoria.chips && categoria.chips.length) {
        var bloco = criar('div', 'categoria-skill__chips');
        bloco.appendChild(criar('span', 'categoria-skill__chips-rotulo', ui ? ui.skillsChipsLabel : ''));
        var listaChips = criar('ul', 'lista-chips');
        categoria.chips.forEach(function (chip) {
          listaChips.appendChild(criar('li', 'chip', chip));
        });
        bloco.appendChild(listaChips);
        card.appendChild(bloco);
      }

      container.appendChild(card);
    });
  }

  /* --- 04.4 Projetos ---------------------------------------------------- */

  /* Quase toda a stack e nome proprio de tecnologia e nao se traduz. Onde o
     item e uma expressao comum (POO, "Arquitetura em camadas"), o data.js
     traz um "stackEn" e ele vale no ingles. */
  function pegarStack(projeto, idioma) {
    if (idioma === 'en' && Array.isArray(projeto.stackEn)) return projeto.stackEn;
    return projeto.stack || [];
  }

  function criarStatus(status, ui) {
    var mapa = {
      live: { classe: 'status--live', rotulo: ui ? ui.projetoStatusLive : '' },
      wip:  { classe: 'status--wip',  rotulo: ui ? ui.projetoStatusWip : '' },
      repo: { classe: 'status--repo', rotulo: ui ? ui.projetoStatusRepo : '' },
      dev:  { classe: 'status--dev',  rotulo: ui ? ui.projetoStatusDev : '' }
    };
    var info = mapa[status] || mapa.repo;

    var selo = criar('span', 'status ' + info.classe);
    var ponto = criar('span', 'status__ponto');
    ponto.setAttribute('aria-hidden', 'true');
    selo.appendChild(ponto);
    selo.appendChild(document.createTextNode(info.rotulo || ''));
    return selo;
  }

  function criarLinkExterno(opcoes) {
    var ui = opcoes.ui;
    var link = criar('a', opcoes.classes);
    link.href = opcoes.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    /* O aria-label substitui o conteúdo do link, então o aviso de "abre em
       nova aba" precisa entrar nele — um <span class="sr-apenas"> seria
       ignorado pelo leitor de tela. */
    link.setAttribute('aria-label', opcoes.aria + ' (' + (ui ? ui.projetoAbrirEmNovaAba : '') + ')');

    var rotulo = criar('span', null, opcoes.rotulo);
    if (opcoes.iconeDepois) {
      link.appendChild(rotulo);
      anexarIcone(link, opcoes.icone, opcoes.classeIcone);
    } else {
      anexarIcone(link, opcoes.icone, opcoes.classeIcone);
      link.appendChild(rotulo);
    }
    return link;
  }

  /* Botão de demonstração desabilitado — só o HortiBox usa (demoEmBreve).
     É um <span> com role="link" e tabindex="0" de propósito: o CSS mostra a
     dica em :focus-visible, o que exige um elemento focável. */
  function criarBotaoDemoIndisponivel(projeto, ui) {
    var falso = criar('span', 'btn btn--pequeno btn--desabilitado');
    falso.setAttribute('role', 'link');
    falso.setAttribute('aria-disabled', 'true');
    falso.setAttribute('tabindex', '0');
    falso.setAttribute('data-dica', ui ? ui.projetoDemoEmBreve : '');
    falso.setAttribute('aria-label', formatar(ui ? ui.projetoAriaDemoIndisponivel : '', { projeto: projeto.nome }));
    anexarIcone(falso, 'external', 'btn__icone');
    falso.appendChild(criar('span', null, ui ? ui.projetoVerSite : ''));
    return falso;
  }

  function criarCapaProjeto(projeto, ui, numero) {
    /* Capa com captura real do projeto. Tem prioridade sobre os placeholders:
       mesmo em obra, ver a tela de verdade diz mais que um aviso desenhado. */
    if (projeto.imagem) {
      var capaImg = criar('div', 'projeto__capa projeto__capa--imagem');
      if (projeto.imagemTipo === 'figura') capaImg.classList.add('projeto__capa--figura');

      var img = document.createElement('img');
      img.className = 'projeto__img';
      img.src = projeto.imagem;
      img.alt = (ui && ui.projetoCapaAlt ? ui.projetoCapaAlt : '') + ' — ' + projeto.nome;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.width = 1200;
      img.height = 525;
      /* Se a imagem falhar, o card nao pode ficar com area quebrada:
         cai para a capa numerada. */
      img.addEventListener('error', function () {
        capaImg.classList.add('projeto__capa--sem-img');
        img.remove();
        capaImg.appendChild(criar('span', 'projeto__capa-titulo', numero));
        capaImg.appendChild(criar('span', 'projeto__capa-sub', projeto.nome));
      });
      capaImg.appendChild(img);

      var selo = criar('span', 'projeto__numero', numero);
      selo.setAttribute('aria-hidden', 'true');
      capaImg.appendChild(selo);
      return capaImg;
    }

    if (projeto.status === 'wip') {
      var obra = criar('div', 'projeto__capa projeto__capa--obra');
      obra.setAttribute('role', 'img');
      obra.setAttribute('aria-label', ui ? ui.projetoEmConstrucaoAria : '');
      obra.setAttribute('title', ui ? ui.projetoEmConstrucaoTexto : '');

      var caixa = criar('span', 'projeto__icone-obra');
      anexarIcone(caixa, 'construction');
      obra.appendChild(caixa);
      obra.appendChild(criar('span', 'projeto__aviso-obra', ui ? ui.projetoEmConstrucaoTitulo : ''));
      /* O sub identifica o projeto, como nas demais capas. Escrever o número
         da vez aqui deixava um "04" solto embaixo do aviso, com cara de bug. */
      obra.appendChild(criar('span', 'projeto__capa-sub', projeto.nome));
      return obra;
    }

    /* Capa decorativa: número grande e nome do projeto. O nome já é anunciado
       pelo <h3>, por isso o bloco inteiro fica oculto para leitores de tela. */
    var capa = criar('div', 'projeto__capa');
    capa.setAttribute('aria-hidden', 'true');
    capa.appendChild(criar('span', 'projeto__capa-titulo', numero));
    capa.appendChild(criar('span', 'projeto__capa-sub', projeto.nome));
    return capa;
  }

  /* Nome no idioma ativo: "nomeEn" e opcional e so vale para EN. */
  function comNomeLocalizado(projeto, idioma) {
    if (idioma !== 'en' || !projeto.nomeEn) return projeto;
    return Object.assign({}, projeto, { nome: projeto.nomeEn });
  }

  function renderizarProjetos(ui, idioma) {
    var container = pegarContainer('grade-projetos');
    if (!container || !DADOS || !Array.isArray(DADOS.projetos)) return;

    limpar(container);

    DADOS.projetos.filter(function (p) { return p.destaque === true; })
      .forEach(function (projeto, indice) {
        projeto = comNomeLocalizado(projeto, idioma);
        var conteudo = projeto[idioma] || projeto.pt || {};
        var numero = (indice + 1) < 10 ? '0' + (indice + 1) : String(indice + 1);

        var card = criar('article', 'projeto revelar');
        card.style.setProperty('--delay', (indice * 70) + 'ms');
        if (projeto.id === 'baluarte') card.classList.add('projeto--largo');
        if (projeto.status === 'wip') card.classList.add('projeto--wip');

        var idTitulo = 'projeto-' + projeto.id + '-titulo';
        card.setAttribute('aria-labelledby', idTitulo);

        card.appendChild(criarCapaProjeto(projeto, ui, numero));

        var corpo = criar('div', 'projeto__corpo');

        var topo = criar('div', 'projeto__topo');
        var titulo = criar('h3', 'projeto__titulo', projeto.nome);
        titulo.id = idTitulo;
        topo.appendChild(titulo);
        topo.appendChild(criarStatus(projeto.status, ui));
        corpo.appendChild(topo);

        corpo.appendChild(criar('p', 'projeto__descricao', conteudo.desc || ''));

        var ressalvas = RESSALVAS[projeto.id] || [];
        if (conteudo.destaques && conteudo.destaques.length) {
          var lista = criar('ul', 'projeto__destaques');
          lista.setAttribute('aria-label', ui ? ui.projetoDestaquesTitulo : '');
          conteudo.destaques.forEach(function (texto, ordem) {
            var classe = 'projeto__destaque';
            /* Ressalvas de honestidade: marcadas visualmente, nunca omitidas. */
            if (ressalvas.indexOf(ordem) !== -1) classe += ' projeto__destaque--ressalva';
            lista.appendChild(criar('li', classe, texto));
          });
          corpo.appendChild(lista);
        }

        var stack = pegarStack(projeto, idioma);
        if (stack.length) {
          var tags = criar('ul', 'lista-tags');
          tags.setAttribute('aria-label', ui ? ui.projetoStackTitulo : '');
          stack.forEach(function (tecnologia) {
            tags.appendChild(criar('li', 'tag', tecnologia));
          });
          corpo.appendChild(tags);
        }

        var acoes = criar('div', 'projeto__acoes');
        var temDemoAtiva = !!projeto.demo;

        if (temDemoAtiva) {
          acoes.appendChild(criarLinkExterno({
            classes: 'btn btn--pequeno btn--primario',
            href: projeto.demo,
            rotulo: ui ? ui.projetoVerSite : '',
            aria: formatar(ui ? ui.projetoAriaDemo : '', { projeto: projeto.nome }),
            ui: ui,
            icone: 'external',
            classeIcone: 'btn__icone'
          }));
        } else if (projeto.demoEmBreve) {
          acoes.appendChild(criarBotaoDemoIndisponivel(projeto, ui));
        }

        if (projeto.repo) {
          /* Sem demo ativa, o repositório vira a ação principal do card. */
          acoes.appendChild(criarLinkExterno({
            classes: 'btn btn--pequeno ' + (temDemoAtiva ? 'btn--fantasma' : 'btn--primario'),
            href: projeto.repo,
            rotulo: ui ? ui.projetoVerRepo : '',
            aria: formatar(ui ? ui.projetoAriaRepo : '', { projeto: projeto.nome }),
            ui: ui,
            icone: 'github',
            classeIcone: 'btn__icone icone-marca'
          }));
        }

        corpo.appendChild(acoes);
        card.appendChild(corpo);
        container.appendChild(card);
      });
  }

  /* --- 04.5 Fundamentos (cards compactos) ------------------------------- */

  function renderizarFundamentos(ui, idioma) {
    var container = pegarContainer('grade-fundamentos');
    if (!container || !DADOS || !Array.isArray(DADOS.projetos)) return;

    limpar(container);

    DADOS.projetos.filter(function (p) { return p.destaque === false; })
      .forEach(function (projeto, indice) {
        projeto = comNomeLocalizado(projeto, idioma);
        var conteudo = projeto[idioma] || projeto.pt || {};

        var card = criar('article', 'fundamento revelar');
        card.style.setProperty('--delay', (indice * 70) + 'ms');

        var idTitulo = 'fundamento-' + projeto.id + '-titulo';
        card.setAttribute('aria-labelledby', idTitulo);

        var topo = criar('div', 'fundamento__topo');
        var titulo = criar('h3', 'fundamento__titulo', projeto.nome);
        titulo.id = idTitulo;
        topo.appendChild(titulo);
        card.appendChild(topo);

        card.appendChild(criar('p', 'fundamento__descricao', conteudo.desc || ''));

        /* Só as três primeiras tecnologias: o card é compacto de propósito. */
        var tags = criar('ul', 'fundamento__tags');
        tags.setAttribute('aria-label', ui ? ui.projetoStackTitulo : '');
        pegarStack(projeto, idioma).slice(0, 3).forEach(function (tecnologia) {
          tags.appendChild(criar('li', 'tag', tecnologia));
        });
        card.appendChild(tags);

        var rodape = criar('div', 'fundamento__rodape');
        if (projeto.repo) {
          rodape.appendChild(criarLinkExterno({
            classes: 'link-repo',
            href: projeto.repo,
            rotulo: ui ? ui.projetoVerRepo : '',
            aria: formatar(ui ? ui.projetoAriaRepo : '', { projeto: projeto.nome }),
            ui: ui,
            icone: 'external',
            iconeDepois: true
          }));
        }
        card.appendChild(rodape);

        container.appendChild(card);
      });
  }

  /* --- 04.6 Certificações ----------------------------------------------- */

  function renderizarCertificacoes(ui, idioma) {
    var container = pegarContainer('grade-certificacoes');
    if (!container || !DADOS || !Array.isArray(DADOS.certificacoes)) return;

    limpar(container);

    DADOS.certificacoes.forEach(function (certificacao, indice) {
      var card = criar('article', 'certificacao revelar');
      card.style.setProperty('--delay', (indice * 60) + 'ms');

      var caixaIcone = criar('span', 'certificacao__icone');
      caixaIcone.setAttribute('aria-hidden', 'true');
      anexarIcone(caixaIcone, 'certificate');
      card.appendChild(caixaIcone);

      var nome = (idioma === 'en' && certificacao.nomeEn) ? certificacao.nomeEn : certificacao.nome;
      card.appendChild(criar('h3', 'certificacao__nome', nome));
      /* A instituição nunca é traduzida. */
      card.appendChild(criar('p', 'certificacao__instituicao', certificacao.org));

      container.appendChild(card);
    });
  }

  /* ========================================================================
     05. REVELAÇÃO AO ROLAR E CONTADORES
     ======================================================================== */

  var observadorRevelar = null;
  var observadorContadores = null;

  function prepararObservadorRevelar() {
    if (reduzido() || !('IntersectionObserver' in window)) return;

    observadorRevelar = new window.IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add('visivel');
        observadorRevelar.unobserve(entrada.target);
      });
    }, {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0
    });
  }

  /* Registra tudo que tem .revelar, inclusive o que acabou de ser criado.
     Com "semAnimacao", o que já está na tela aparece direto — evita a
     página inteira piscar de novo quando o idioma muda. */
  function registrarRevelaveis(raiz, semAnimacao) {
    $$('.revelar', raiz || document).forEach(function (elemento) {
      if (elemento.classList.contains('visivel')) return;

      if (!observadorRevelar) {
        elemento.classList.add('visivel');
        return;
      }
      if (semAnimacao && elemento.getBoundingClientRect().top < window.innerHeight) {
        elemento.style.setProperty('--delay', '0ms');
        elemento.classList.add('visivel');
        return;
      }
      observadorRevelar.observe(elemento);
    });
  }

  function animarContador(item) {
    var duracao = 1200;
    var inicio = (window.performance && window.performance.now)
      ? window.performance.now()
      : Date.now();

    function passo(agora) {
      var instante = agora || ((window.performance && window.performance.now)
        ? window.performance.now()
        : Date.now());
      var t = Math.min(1, (instante - inicio) / duracao);
      var suave = 1 - Math.pow(1 - t, 3);

      item.no.nodeValue = String(Math.round(item.alvo * suave));
      if (t < 1) window.requestAnimationFrame(passo);
      else item.no.nodeValue = String(item.alvo);
    }

    window.requestAnimationFrame(passo);
  }

  function prepararContadores(animar) {
    if (observadorContadores) {
      observadorContadores.disconnect();
      observadorContadores = null;
    }
    if (!contadores.length) return;

    var podeAnimar = animar
      && !reduzido()
      && ('IntersectionObserver' in window)
      && !!window.requestAnimationFrame;

    if (!podeAnimar) {
      contadores.forEach(function (item) { item.no.nodeValue = String(item.alvo); });
      return;
    }

    observadorContadores = new window.IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        observadorContadores.unobserve(entrada.target);

        for (var i = 0; i < contadores.length; i += 1) {
          if (contadores[i].elemento === entrada.target) {
            animarContador(contadores[i]);
            break;
          }
        }
      });
    }, { threshold: 0.4 });

    contadores.forEach(function (item) {
      item.no.nodeValue = '0';
      observadorContadores.observe(item.elemento);
    });
  }

  /* ========================================================================
     06. CABEÇALHO, SCROLLSPY, ÂNCORAS E VOLTAR AO TOPO
     ======================================================================== */

  function garantirBotaoTopo() {
    if (document.getElementById('voltar-ao-topo')) return;

    /* Rede de segurança: se o HTML não trouxer o botão, ele é criado aqui
       com os mesmos ganchos de i18n usados na marcação original. */
    var botao = criar('button', 'voltar-ao-topo');
    botao.type = 'button';
    botao.id = 'voltar-ao-topo';
    botao.setAttribute('data-i18n-attr', 'aria-label:voltarAoTopo|title:voltarAoTopo');
    anexarIcone(botao, 'arrow-up');
    document.body.appendChild(botao);
  }

  function topoDoElemento(elemento) {
    return elemento.getBoundingClientRect().top + rolagemAtual();
  }

  /* Medidas de layout guardadas fora do evento de rolagem.
     Assim o handler de scroll faz só aritmética e troca de classe — nada de
     forçar recálculo de layout a cada quadro. */
  var medidas = { alturaHeader: 68, alturaDocumento: 0, secoes: [] };

  function medir() {
    medidas.alturaHeader = alturaCabecalho();
    medidas.alturaDocumento = document.documentElement.scrollHeight;
    medidas.secoes = [];

    $$('.nav__link').forEach(function (link) {
      var href = link.getAttribute('href') || '';
      if (href.charAt(0) !== '#' || href.length < 2) return;

      var secao = document.getElementById(href.slice(1));
      if (!secao) return;
      medidas.secoes.push({ link: link, topo: topoDoElemento(secao) });
    });
  }

  function atualizarCabecalho() {
    var y = rolagemAtual();
    var cabecalho = document.getElementById('cabecalho');
    var botaoTopo = document.getElementById('voltar-ao-topo');

    if (cabecalho) cabecalho.classList.toggle('rolado', y > 40);
    if (botaoTopo) botaoTopo.classList.toggle('visivel', y > 420);
  }

  function atualizarScrollspy() {
    if (!medidas.secoes.length) medir();
    if (!medidas.secoes.length) return;

    var y = rolagemAtual();
    var limite = y + medidas.alturaHeader + 32;
    var ativa = medidas.secoes[0];

    medidas.secoes.forEach(function (secao) {
      if (secao.topo <= limite) ativa = secao;
    });

    /* No fim da página o último item sempre ganha o destaque — senão as
       seções curtas do rodapé nunca chegam a ser marcadas. */
    if (window.innerHeight + y >= medidas.alturaDocumento - 2) {
      ativa = medidas.secoes[medidas.secoes.length - 1];
    }

    medidas.secoes.forEach(function (secao) {
      var eAtiva = secao === ativa;
      secao.link.classList.toggle('ativo', eAtiva);
      if (eAtiva) secao.link.setAttribute('aria-current', 'page');
      else secao.link.removeAttribute('aria-current');
    });
  }

  /* Atualiza a URL sem recarregar, preservando o resto do endereço. */
  function trocarNaURL(mudanca) {
    if (!window.history || !window.history.replaceState) return;
    try {
      var url = new URL(window.location.href);
      mudanca(url);
      window.history.replaceState(window.history.state, '', url.toString());
    } catch (erro) {
      /* file:// e navegadores antigos podem recusar: seguir sem atualizar */
    }
  }

  function irParaSecao(secao, hash) {
    var destino = Math.max(0, topoDoElemento(secao) - alturaCabecalho() - 16);
    rolarSuave(destino);

    /* Move o foco junto com a rolagem, senão o teclado continua no topo. */
    var tinhaTabindex = secao.hasAttribute('tabindex');
    if (!tinhaTabindex) secao.setAttribute('tabindex', '-1');
    try {
      secao.focus({ preventScroll: true });
    } catch (erro) {
      secao.focus();
    }
    if (!tinhaTabindex) {
      secao.addEventListener('blur', function limparTabindex() {
        secao.removeAttribute('tabindex');
        secao.removeEventListener('blur', limparTabindex);
      });
    }

    trocarNaURL(function (url) { url.hash = hash; });
  }

  /* ========================================================================
     07. MENU MOBILE
     ======================================================================== */

  function sincronizarAriaMenu() {
    var ui = uiAtual();
    var botao = document.getElementById('botao-menu');
    if (!ui || !botao) return;
    botao.setAttribute('aria-label', estado.menuAberto ? ui.menuFechar : ui.menuAbrir);
  }

  function abrirMenu() {
    var botao = document.getElementById('botao-menu');
    var nav = document.getElementById('nav-principal');
    if (!botao || !nav) return;

    estado.menuAberto = true;
    botao.setAttribute('aria-expanded', 'true');
    nav.classList.add('aberto');
    document.body.classList.add('menu-aberto');
    sincronizarAriaMenu();
  }

  function fecharMenu(devolverFoco) {
    var botao = document.getElementById('botao-menu');
    var nav = document.getElementById('nav-principal');
    if (!botao || !nav) return;
    if (!estado.menuAberto) return;

    estado.menuAberto = false;
    botao.setAttribute('aria-expanded', 'false');
    nav.classList.remove('aberto');
    document.body.classList.remove('menu-aberto');
    sincronizarAriaMenu();

    if (devolverFoco) {
      try { botao.focus({ preventScroll: true }); } catch (erro) { botao.focus(); }
    }
  }

  function alternarMenu() {
    if (estado.menuAberto) fecharMenu(false);
    else abrirMenu();
  }

  /* O painel só existe até 768px. Passando disso ele precisa fechar, senão o
     body fica preso em overflow:hidden e a página inteira para de rolar.
     Chamado tanto pelo matchMedia quanto pelo resize: se um dos dois eventos
     falhar, o outro cobre. */
  function verificarLarguraMenu() {
    if (!estado.menuAberto) return;
    if (window.innerWidth > 768) fecharMenu(false);
  }

  /* ========================================================================
     08. EFEITO DE DIGITAÇÃO
     --------------------------------------------------------------------
     Só na frase do hero. A janela de código é estática e bilíngue via
     .txt-pt / .txt-en — o JavaScript não encosta nela.
     ======================================================================== */

  var temporizadorDigitacao = null;

  function iniciarDigitacao() {
    var alvo = $('.heroi__frase');
    if (!alvo) return;

    if (temporizadorDigitacao) {
      window.clearTimeout(temporizadorDigitacao);
      temporizadorDigitacao = null;
    }

    var ui = uiAtual();
    var texto = ui ? ui.heroTitulo2 : alvo.textContent;
    if (!texto) return;

    if (reduzido()) {
      alvo.textContent = texto;
      alvo.style.minHeight = '';
      return;
    }

    /* Mede a altura com o texto completo e reserva o espaço: sem isso a
       digitação empurraria o hero linha a linha. */
    alvo.textContent = texto;
    var altura = alvo.getBoundingClientRect().height;
    if (altura) alvo.style.minHeight = altura + 'px';

    alvo.textContent = '';
    var no = document.createTextNode('');
    var cursor = criar('span', 'cursor');
    cursor.setAttribute('aria-hidden', 'true');
    alvo.appendChild(no);
    alvo.appendChild(cursor);

    var indice = 0;

    function passo() {
      no.nodeValue = texto.slice(0, indice);

      if (indice >= texto.length) {
        temporizadorDigitacao = window.setTimeout(function () {
          if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
          alvo.style.minHeight = '';
        }, 900);
        return;
      }
      indice += 1;
      temporizadorDigitacao = window.setTimeout(passo, 30);
    }

    /* Pequena espera para a frase entrar junto com a animação do hero. */
    temporizadorDigitacao = window.setTimeout(passo, 450);
  }

  /* ========================================================================
     09. TROCA DE IDIOMA E ARRANQUE
     ======================================================================== */

  function renderizarTudo(ui, idioma) {
    renderizarStats(ui, idioma);
    /* Na ordem da página: estatísticas > trajetória > skills. Como a troca de
       idioma passa por definirIdioma -> renderizarTudo, a linha do tempo
       re-renderiza junto com o resto — não há caminho paralelo.
       O registrarRevelaveis abaixo pega os .revelar recém-criados e o
       scrollspy é genérico (percorre .nav__link), então nenhum dos dois
       precisa saber que a seção existe. */
    renderizarTrajetoria(ui, idioma);
    renderizarSkills(ui, idioma);
    renderizarProjetos(ui, idioma);
    renderizarFundamentos(ui, idioma);
    renderizarCertificacoes(ui, idioma);

    registrarRevelaveis(document, !estado.primeiraRenderizacao);
    prepararContadores(estado.primeiraRenderizacao);
    estado.primeiraRenderizacao = false;
  }

  function definirIdioma(novo, opcoes) {
    var config = opcoes || {};
    var idioma = IDIOMAS.indexOf(novo) >= 0 ? novo : 'pt';
    var ui = (DADOS && DADOS.ui) ? DADOS.ui[idioma] : null;
    var raiz = document.documentElement;

    estado.idioma = idioma;

    /* 1. liga .txt-pt / .txt-en e a versão certa da janela de código */
    raiz.setAttribute('data-idioma', idioma);
    /* 2. idioma do documento */
    raiz.setAttribute('lang', (ui && ui.htmlLang) || (idioma === 'en' ? 'en' : 'pt-BR'));
    /* 3. preferência do visitante */
    try {
      window.localStorage.setItem(CHAVE_IDIOMA, idioma);
    } catch (erro) {
      /* modo privativo ou storage bloqueado: apenas segue */
    }

    if (ui) {
      aplicarTextos(ui);
      aplicarAtributos(ui);
    } else {
      avisar('SITE_DATA.ui indisponível — a página fica com os textos do HTML.');
    }

    aplicarLocale(idioma);
    aplicarSeletorIdioma(ui, idioma);
    aplicarSobre(idioma);
    sincronizarAriaMenu();

    /* 4. re-renderiza as grades preservando a posição de rolagem */
    var posicao = rolagemAtual();
    renderizarTudo(ui, idioma);
    if (!config.inicial) {
      rolarSemAnimacao(posicao);
      /* 5. link compartilhável */
      trocarNaURL(function (url) { url.searchParams.set('lang', idioma); });
    }

    iniciarDigitacao();
    /* As grades mudaram de altura: remede antes de reavaliar o scrollspy. */
    medir();
    atualizarScrollspy();
  }

  /* Precedência: ?lang= > localStorage > idioma do navegador > pt.
     O script inline do <head> já resolveu os dois primeiros e deixou o
     resultado em window.__IDIOMA_INICIAL__; aqui só entra o navegador
     quando o visitante nunca escolheu nada. */
  function resolverIdiomaInicial() {
    var explicito = null;

    try {
      var parametro = new URLSearchParams(window.location.search).get('lang');
      if (IDIOMAS.indexOf(parametro) >= 0) {
        explicito = parametro;
      } else {
        var salvo = window.localStorage.getItem(CHAVE_IDIOMA);
        if (IDIOMAS.indexOf(salvo) >= 0) explicito = salvo;
      }
    } catch (erro) {
      /* URL ou storage indisponíveis */
    }

    if (explicito) return explicito;

    var doNavegador = String(window.navigator.language || '').toLowerCase();
    if (doNavegador.indexOf('en') === 0) return 'en';

    if (IDIOMAS.indexOf(window.__IDIOMA_INICIAL__) >= 0) return window.__IDIOMA_INICIAL__;
    return 'pt';
  }

  function ligarEventos() {
    /* --- seletor de idioma --- */
    $$('[data-idioma-opcao]').forEach(function (botao) {
      botao.addEventListener('click', function () {
        var opcao = botao.getAttribute('data-idioma-opcao');
        if (!opcao || opcao === estado.idioma) return;
        definirIdioma(opcao, {});
      });
    });

    /* --- menu mobile --- */
    var botaoMenu = document.getElementById('botao-menu');
    if (botaoMenu) botaoMenu.addEventListener('click', alternarMenu);

    var sobreposicao = document.getElementById('sobreposicao-menu');
    if (sobreposicao) sobreposicao.addEventListener('click', function () { fecharMenu(true); });

    document.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape' || evento.key === 'Esc') fecharMenu(true);
    });

    if (window.matchMedia) {
      var acimaDoMobile = window.matchMedia('(min-width: 769px)');
      if (acimaDoMobile.addEventListener) acimaDoMobile.addEventListener('change', verificarLarguraMenu);
      else if (acimaDoMobile.addListener) acimaDoMobile.addListener(verificarLarguraMenu);
    }

    /* --- âncoras internas com desconto do cabeçalho fixo --- */
    document.addEventListener('click', function (evento) {
      if (evento.defaultPrevented) return;
      if (evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;
      if (!(evento.target instanceof Element)) return;

      var link = evento.target.closest('a[href]');
      if (!link) return;

      var href = link.getAttribute('href') || '';
      if (href.charAt(0) !== '#' || href.length < 2) return;

      var secao = document.getElementById(href.slice(1));
      if (!secao) return;

      evento.preventDefault();
      if (link.classList.contains('nav__link')) fecharMenu(false);
      irParaSecao(secao, href);
    });

    /* --- voltar ao topo --- */
    var botaoTopo = document.getElementById('voltar-ao-topo');
    if (botaoTopo) {
      botaoTopo.addEventListener('click', function () {
        rolarSuave(0);
        var marca = $('.marca');
        if (marca) {
          try { marca.focus({ preventScroll: true }); } catch (erro) { marca.focus(); }
        }
      });
    }

    /* --- rolagem: cabeçalho, botão de topo e scrollspy ---
       Sem requestAnimationFrame de propósito: as medidas já estão em cache,
       então o handler só compara números. Um throttle por rAF travaria de vez
       se a aba fosse escondida entre o evento e o quadro seguinte. */
    function aoRolar() {
      atualizarCabecalho();
      atualizarScrollspy();
    }

    function aoRedimensionar() {
      verificarLarguraMenu();
      medir();
      aoRolar();
    }

    window.addEventListener('scroll', aoRolar, { passive: true });
    window.addEventListener('resize', aoRedimensionar, { passive: true });
    /* Fontes e imagens chegam depois e mudam a altura das seções. */
    window.addEventListener('load', aoRedimensionar);
  }

  function iniciar() {
    if (!DADOS) {
      avisar('SITE_DATA não encontrado. Confirme que data.js é carregado antes de main.js. '
        + 'A página segue funcionando com o conteúdo estático do HTML.');
    }

    garantirBotaoTopo();
    prepararObservadorRevelar();
    ligarEventos();

    definirIdioma(resolverIdiomaInicial(), { inicial: true });

    medir();
    atualizarCabecalho();
    atualizarScrollspy();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }

  /* Único global exposto — útil para depuração e para trocar o idioma
     a partir do console. */
  window.PORTFOLIO = {
    get idioma() { return estado.idioma; },
    definirIdioma: function (novo) { definirIdioma(novo, {}); },
    icones: ICONES
  };
})();
