---
title: "Modelo de write-up: Máquina Exemplo"
description: "Estrutura-padrão para documentar uma máquina ou laboratório: do reconhecimento às lições aprendidas e mitigações."
date: 2026-11-30
category: Pentest
platform: "Plataforma de exemplo"
os: Linux
difficulty: Fácil
tools: [nmap, gobuster, netcat]
link: ""
tags: [modelo, write-up, enumeracao, privesc]
sample: true
---

> Esta máquina é **fictícia**. O texto é um esqueleto para copiar: duplique este arquivo em `collections/_writeups/`, troque os campos do cabeçalho (plataforma, sistema, dificuldade, ferramentas) e substitua o conteúdo pelo seu raciocínio real. Termos como `<IP-DO-ALVO>` indicam onde entram os seus dados.
{: .note }

## Resumo

Em 3 ou 4 linhas: qual era o objetivo, qual foi o caminho geral (por exemplo, *enumeração web → acesso inicial → escalada de privilégios*) e qual foi a principal lição.

## Reconhecimento

Comece sempre pelo que está exposto. Registre o comando **e** o que você concluiu a partir da saída.

```bash
nmap -sC -sV -oN nmap/inicial <IP-DO-ALVO>
```

| Porta | Serviço | Observação |
| :-- | :-- | :-- |
| 22/tcp | SSH | [versão encontrada] |
| 80/tcp | HTTP | [o que o site mostra] |

> Explique **por que** você olhou para cada porta, não só o que encontrou. É isso que torna o write-up útil para quem está aprendendo.
{: .tip }

## Enumeração

[Descreva o que você investigou em cada serviço e por quê.]

```bash
gobuster dir -u http://<IP-DO-ALVO> -w <CAMINHO-DA-WORDLIST> -o gobuster.txt
```

Mostre também os **becos sem saída**: o que você tentou e não funcionou ensina tanto quanto o caminho certo.

## Acesso inicial

[Qual falha ou configuração permitiu o primeiro acesso? Qual o impacto?]

## Escalada de privilégios

Alguns pontos que costumam valer uma checagem em Linux:

```bash
id
sudo -l
find / -perm -4000 -type f 2>/dev/null
```

[Explique o que apareceu e como isso levou ao acesso de maior privilégio.]

## Lições aprendidas

- [O que eu não sabia antes desta máquina?]
- [Que conceito eu preciso revisar?]
- [O que eu faria diferente da próxima vez?]

## Como corrigir (visão do Blue Team)

Um bom write-up não termina na invasão. Para cada falha explorada, escreva a **mitigação**:

| Falha | Correção |
| :-- | :-- |
| [Falha 1] | [Como corrigir ou detectar] |
| [Falha 2] | [Como corrigir ou detectar] |

## Checklist antes de publicar

- [ ] A máquina/sala **permite** publicação de write-up (muitas plataformas só liberam as aposentadas).
- [ ] Flags, hashes e credenciais estão **ocultos** ou omitidos.
- [ ] Citei as fontes e ferramentas usadas.
- [ ] Revisei o texto como se fosse explicar para alguém que ainda não conhece a técnica.
