# Portfólio — Leonardo Rodrigues

Site pessoal publicado em **<https://leonardolraf.github.io>**.

Bilíngue (português e inglês), sem framework e sem etapa de build: são cinco arquivos
estáticos servidos direto pelo GitHub Pages.

## Como funciona

| Arquivo | Papel |
|---|---|
| `index.html` | Tela de entrada onde o visitante escolhe o idioma. Autocontida: CSS e JS embutidos, sem dependência dos outros arquivos. |
| `portfolio.html` | A página em si. Só a estrutura semântica — todo texto visível é marcado com `data-i18n` e preenchido em tempo de execução. |
| `assets/js/data.js` | Fonte única de conteúdo. Um objeto `SITE_DATA` com `ui.pt` e `ui.en` (89 chaves cada, em paridade), projetos, skills, trajetória e certificações. |
| `assets/js/main.js` | Resolve o idioma, renderiza as seções a partir do `data.js`, e cuida das interações (scrollspy, menu móvel, animações de entrada). |
| `assets/css/styles.css` | Design system: tokens de cor, tipografia fluida com `clamp()`, grades responsivas e os estados dos componentes. |

## Decisões de projeto

**Uma página, não duas.** Em vez de `pt.html` e `en.html` duplicados, existe uma única
`portfolio.html` que troca o idioma em tempo de execução. Evita manter duas cópias do HTML
em sincronia — a divergência entre elas seria questão de tempo.

**Idioma resolvido em cascata:** parâmetro `?lang=` na URL → `localStorage` → idioma do
navegador → português. Trocar de idioma não recarrega a página: o conteúdo é re-renderizado,
a posição de rolagem é preservada e a URL é atualizada com `history.replaceState`, de modo
que o link continua compartilhável.

**Conteúdo separado da apresentação.** O HTML não contém nenhum texto de projeto ou skill.
Isso permite acrescentar um projeto editando apenas o `data.js`, sem tocar em marcação.

**Sem dependências externas além das fontes.** Nenhum CDN de JavaScript, nenhuma biblioteca
de ícones remota — os ícones são SVG embutidos. O site funciona offline depois de carregado
e não quebra se um serviço de terceiro sair do ar.

**Acessibilidade:** `prefers-reduced-motion` desliga todas as animações, `:focus-visible` em
todos os elementos focáveis, skip-link, hierarquia de headings com um único `h1`, e nenhuma
rolagem horizontal até 360px de largura.

## Rodando localmente

```bash
python -m http.server 4173
```

Depois abra <http://localhost:4173>. Um servidor é necessário porque o `localStorage` fica
restrito no protocolo `file://` em alguns navegadores.
