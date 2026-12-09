---
title: "Reconhecimento com Nmap: do ping ao scan de serviços"
description: "Um roteiro prático e cheatsheet para descobrir hosts, portas abertas e versões de serviços em um laboratório próprio."
date: 2026-11-25
category: Pentest
tags: [nmap, reconhecimento, redes, cheatsheet]
featured: true
sample: true
---

O Nmap é a ferramenta clássica para mapear uma rede: quais máquinas estão ativas, quais portas estão abertas e o que roda em cada uma. Este guia segue uma ordem de trabalho que funciona bem em laboratórios.

> Escaneie **apenas** redes e máquinas suas ou para as quais você tem autorização por escrito. Nos exemplos, `192.168.56.101` representa uma VM de laboratório.
{: .warning }

## 1. Descobrir quais hosts estão ativos

```bash
nmap -sn 192.168.56.0/24
```

`-sn` faz só a descoberta de hosts (sem varrer portas). Se o alvo bloqueia ping e você já sabe que ele existe, pule essa etapa com `-Pn`.

## 2. Encontrar todas as portas abertas

Comece rápido e amplo, depois aprofunde apenas no que importa.

```bash
sudo nmap -sS -p- --min-rate 1000 --open -oN portas.txt 192.168.56.101
```

| Opção | O que faz |
| :-- | :-- |
| `-sS` | Scan SYN ("semiaberto"); exige privilégios de root |
| `-p-` | Todas as 65535 portas TCP (padrão: só as 1000 mais comuns) |
| `--min-rate 1000` | Envia no mínimo 1000 pacotes por segundo |
| `--open` | Mostra apenas portas abertas |
| `-oN arquivo` | Salva a saída em texto normal |

Sem `sudo`, use `-sT` (connect scan), um pouco mais lento e mais visível.

## 3. Identificar serviços e versões

Agora aponte para as portas descobertas. Um jeito prático é extrair a lista do arquivo anterior:

```bash
ports=$(grep -oP '^\d+(?=/tcp)' portas.txt | paste -sd, -)
nmap -sV -sC -p "$ports" -oA servicos 192.168.56.101
```

- `-sV` tenta descobrir o serviço e a versão;
- `-sC` roda os scripts padrão (NSE) considerados seguros;
- `-oA servicos` grava nos três formatos (`.nmap`, `.xml`, `.gnmap`).

## Como interpretar o estado das portas

| Estado | Significado |
| :-- | :-- |
| `open` | Há um serviço aceitando conexões |
| `closed` | Acessível, mas sem serviço escutando |
| `filtered` | Algo (firewall) impede saber se está aberta |
| <code>open&#124;filtered</code> | Não deu para distinguir (comum em UDP) |

## Cheatsheet

```console
$ nmap -sU --top-ports 20 192.168.56.101     # UDP: as 20 portas mais comuns
$ nmap -A 192.168.56.101                     # -sV -sC -O + traceroute
$ nmap --script http-title -p 80,8080 192.168.56.101
$ nmap -iL alvos.txt -oA varredura           # alvos a partir de um arquivo
```

> `-A` é conveniente, mas faz bastante barulho. Em ambientes reais, prefira o menor número de sondagens necessário.
{: .tip }

## Armadilhas comuns

1. Confiar só nas 1000 portas padrão e perder um serviço em porta alta.
2. Esquecer o UDP (DNS, SNMP e outros serviços vivem nele).
3. Tratar `filtered` como "fechada": significa apenas que não deu para saber.
4. Não salvar a saída. Use sempre `-oA` ou `-oN`.

## Próximos passos

Com os serviços identificados, o passo seguinte é a **enumeração** específica de cada um (web, SMB, SSH, etc.), assunto para um próximo post.
