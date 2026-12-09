---
layout: page
permalink: /sobre/
title: Sobre
eyebrow: "Quem escreve e por quê"
description: "Um blog pessoal de quem está construindo a trajetória em cibersegurança e aprende documentando."
---

<!-- ============================================================
     EDITE ESTE ARQUIVO. Tudo entre [colchetes] é um espaço para
     você preencher com informações reais. Não deixe nada que
     não seja verdade — este texto é o seu cartão de visitas.
     ============================================================ -->

## Quem sou

Olá, eu sou **[Seu Nome]**. [Uma ou duas frases sobre você: de onde vem, o que faz hoje e o que te levou até a segurança da informação.]

Estou no começo/meio/[ajuste conforme a sua realidade] da minha trajetória em cibersegurança e este blog é o lugar onde registro o caminho.

## Por que este blog existe

Escrever é a forma mais honesta que encontrei de descobrir o que eu realmente entendi — e o que só achei que entendi. Aqui eu:

- documento a minha **jornada de aprendizado**, com os acertos e os tropeços;
- organizo anotações de **Linux, redes, programação e segurança**;
- registro **write-ups** de máquinas e laboratórios que resolvo;
- guardo **tutoriais e cheatsheets** que eu mesmo vou querer consultar depois;
- falo de **segurança digital e privacidade** do dia a dia.

## Como eu escrevo

> **Combinado com você, leitora ou leitor:** o que está aqui é estudo, não verdade absoluta. Posso errar — e, quando errar, quero ser corrigido. Se achar um erro, [me avise por aqui](#contato).
{: .note }

Algumas regras que sigo:

1. Só pratico em ambientes onde tenho **autorização**: laboratórios próprios e plataformas de treino.
2. Só publico write-ups de conteúdo que a plataforma **permite divulgar**.
3. Cito as fontes de onde aprendi.
4. Atualizo posts antigos quando descubro que estavam incompletos ou errados.

## Onde estou na jornada

<!-- Edite com fatos verdadeiros: cursos, certificações em andamento, ferramentas, plataformas. -->

| Tema                          | Situação                  |
| :---------------------------- | :------------------------ |
| [Ex.: Linux e terminal]       | [Estudando / Praticando]  |
| [Ex.: Redes (TCP/IP)]         | [Estudando]               |
| [Ex.: Programação — Python]   | [Estudando]               |
| [Ex.: Plataformas de treino]  | [TryHackMe, HTB, ...]     |

## Contato

{% if site.email.size > 0 or site.github.size > 0 or site.linkedin.size > 0 %}Você pode me encontrar por aqui:

{% if site.email.size > 0 %}- E-mail: [{{ site.email }}](mailto:{{ site.email }})
{% endif %}{% if site.github.size > 0 %}- GitHub: [@{{ site.github }}](https://github.com/{{ site.github }})
{% endif %}{% if site.linkedin.size > 0 %}- LinkedIn: [{{ site.linkedin }}](https://www.linkedin.com/in/{{ site.linkedin }})
{% endif %}{% else %}[Preencha `email`, `github` ou `linkedin` no `_config.yml` e seus contatos aparecem aqui automaticamente.]{% endif %}
{% if site.hackthebox.size > 0 %}
- Hack The Box: [perfil público](https://app.hackthebox.com/profile/{{ site.hackthebox }})
{% endif %}{% if site.tryhackme.size > 0 %}- TryHackMe: [{{ site.tryhackme }}](https://tryhackme.com/p/{{ site.tryhackme }})
{% endif %}
