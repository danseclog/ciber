---
layout: page
permalink: /sobre/
title: Sobre
description: ""
---

<!-- Edite este arquivo. O que está entre [colchetes] é para você preencher com informações reais. -->

Eu sou [Seu Nome]. [Uma ou duas frases: o que você faz hoje e como chegou na segurança da informação.]

Este blog é onde eu anoto o que estudo: fundamentos de Linux, redes e programação, write-ups de máquinas e laboratórios, tutoriais que eu mesmo vou querer reler e algumas coisas sobre segurança digital no dia a dia.

Posso errar. Se você achar um erro, me avise ([contato](#contato)) que eu corrijo.

## Como eu trabalho

- Só pratico em máquinas minhas ou em plataformas de treino.
- Só publico write-up quando a plataforma permite.
- Quando aprendo algo novo sobre um post antigo, atualizo o post.

## Onde estou

<!-- Só coloque o que for verdade: cursos, plataformas, ferramentas. -->

| Tema | Situação |
| :-- | :-- |
| [Linux] | [estudando] |
| [Redes] | [estudando] |
| [Plataformas de treino] | [TryHackMe, HTB...] |

## Contato

{% if site.email.size > 0 %}- E-mail: [{{ site.email }}](mailto:{{ site.email }})
{% endif %}{% if site.github.size > 0 %}- GitHub: [@{{ site.github }}](https://github.com/{{ site.github }})
{% endif %}{% if site.linkedin.size > 0 %}- LinkedIn: [{{ site.linkedin }}](https://www.linkedin.com/in/{{ site.linkedin }})
{% endif %}{% if site.hackthebox.size > 0 %}- Hack The Box: [perfil](https://app.hackthebox.com/profile/{{ site.hackthebox }})
{% endif %}{% if site.tryhackme.size > 0 %}- TryHackMe: [{{ site.tryhackme }}](https://tryhackme.com/p/{{ site.tryhackme }})
{% endif %}
[Preencha email, github ou linkedin no `_config.yml` e eles aparecem aqui.]
