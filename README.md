# Lab de Segurança — blog pessoal de cibersegurança (Jekyll)

Tema escuro/claro no estilo do tema original (preto + verde, Fira Code, janela com moldura), mais limpo, para um blog sobre a jornada em cibersegurança. Derivado do tema
**pRoJEct-NeGYa** (MIT, veja `LICENSE`), redesenhado: mesma estrutura de pastas (`src/`, `collections/`,
`pages/`), 100% compatível com GitHub Pages (só `jekyll-sitemap`, nenhum plugin externo).

## Primeiros passos
1. Edite `_config.yml`: `title`, `tagline`, `owner`, `url`, `baseurl` e redes (campos marcados com `>>> EDITE <<<`).
2. Edite `pages/index.md` (textos da home e "Estudando agora") e `pages/sobre.md` (tudo entre `[colchetes]` é placeholder).
3. Apague as publicações de exemplo (as que têm `sample: true` no front matter) quando tiver as suas.

## Adicionar uma publicação
Crie `AAAA-MM-DD-titulo.md` na pasta do tipo:

| Tipo | Pasta |
| --- | --- |
| Artigo | `collections/_posts/` |
| Write-up | `collections/_writeups/` |
| Fundamentos | `collections/_fundamentos/` |
| Tutorial | `collections/_tutoriais/` |
| Segurança digital | `collections/_seguranca_digital/` |

```yaml
---
title: "Título"
description: "Uma frase para listas e buscadores."
date: 2026-12-09
category: Linux          # área ampla (uma só)
tags: [linux, redes]     # tópicos específicos
featured: true           # opcional: destaque na home
toc: false               # opcional: sem sumário
---
```
Write-ups aceitam ainda: `platform`, `os`, `difficulty` (Fácil/Média/Difícil/Insana), `tools: [...]`, `link`.
A data não pode estar no futuro (senão o GitHub Pages não publica). Veja o post
"Como escrever neste blog" para callouts (`{: .tip }`), blocos `console`, diagramas Mermaid e fórmulas (`math: true`).
Imagens: pasta `images/`.

## Testar localmente
```bash
bundle install
bundle exec jekyll serve   # http://localhost:4000
```

## Publicar no GitHub Pages
1. Crie o repositório `SEU-USUARIO.github.io` (site de usuário) e envie estes arquivos para a branch `main`.
   Em `_config.yml` use `url: "https://SEU-USUARIO.github.io"` e `baseurl: ""`.
   (Para repositório com outro nome, use `baseurl: "/nome-do-repo"`.)
2. Em **Settings → Pages**, escolha *Deploy from a branch* → `main` → `/ (root)`.
3. Aguarde o build e acesse a URL.

## Personalização
- Cores: `src/_sass/abstracts/_themes.scss` (troque `--accent` para mudar o destaque do site).
- Fonte (auto-hospedada): Fira Code, em `src/assets/fonts/`.
- Fundo animado e janela: `rain: false` no `_config.yml` desliga a chuva de caracteres; o botão do topo alterna a largura total.
- Menu: `src/_data/navigation.yml`. Tipos de publicação: `src/_data/sections.yml`.
- Comentários (opcional, Giscus): preencha `giscus:` em `_config.yml`.

## O que mudou em relação ao tema original
Removidos: janela "terminal" com chuva Matrix, cursores, Font Awesome, criptografia sjcl, Disqus fixo.
Mantidos: Jekyll/Liquid, coleções, SCSS modular, TOC por Liquid (`toc.html`), Mermaid e MathJax (agora sob demanda).
