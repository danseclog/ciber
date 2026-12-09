---
title: "Permissões de arquivos no Linux: o essencial"
description: "Como ler o ls -l, entender rwx e a notação octal, usar chmod, chown e umask, e por que SUID importa para segurança."
date: 2026-11-10
category: Linux
tags: [linux, permissoes, fundamentos, privesc]
sample: true
---

Quase toda conversa sobre segurança em Linux passa, cedo ou tarde, por permissões. Entender o que `-rwxr-xr--` significa é pré-requisito para configurar um servidor com cuidado — e para reconhecer uma configuração frágil.

## Lendo a saída do `ls -l`

```console
$ ls -l script.sh
-rwxr-xr-- 1 ana dev 1204 dez  1 10:00 script.sh
```

O primeiro bloco, `-rwxr-xr--`, tem 10 caracteres:

| Posição | Exemplo | Significado |
| :-- | :-- | :-- |
| 1 | `-` | Tipo: `-` arquivo, `d` diretório, `l` link simbólico |
| 2–4 | `rwx` | Permissões do **dono** (`ana`) |
| 5–7 | `r-x` | Permissões do **grupo** (`dev`) |
| 8–10 | `r--` | Permissões de **todos os outros** |

Cada trio pode ter leitura (`r`), escrita (`w`) e execução (`x`).

## Notação octal

Cada permissão vale um número e o trio é a soma deles:

| Permissão | Valor |
| :-- | --: |
| `r` (ler) | 4 |
| `w` (escrever) | 2 |
| `x` (executar) | 1 |

Então `rwx` = 4+2+1 = **7**, `r-x` = **5**, `r--` = **4**. O arquivo acima é `754`. Alguns valores que você vai ver o tempo todo:

| Octal | Simbólico | Uso típico |
| :-- | :-- | :-- |
| `600` | `rw-------` | Chaves privadas, arquivos pessoais |
| `644` | `rw-r--r--` | Arquivos comuns, legíveis por todos |
| `700` | `rwx------` | Diretório privado, como `~/.ssh` |
| `755` | `rwxr-xr-x` | Programas e diretórios públicos |

## Arquivos e diretórios não são iguais

Em diretórios, as mesmas letras significam outra coisa:

- `r`: listar os nomes dentro do diretório;
- `w`: criar, renomear e apagar entradas (precisa de `x` junto);
- `x`: "atravessar" o diretório para acessar o que está dentro.

## Mudando permissões e donos

```bash
chmod 600 chave_privada          # modo octal
chmod u+x script.sh              # dá execução ao dono
chmod g-w,o-rwx relatorio.txt    # tira escrita do grupo e tudo dos outros
sudo chown ana:dev projeto/      # muda dono e grupo
sudo chown -R ana:dev projeto/   # recursivo
```

> Evite `chmod -R 777`. Deixar tudo aberto "para funcionar" costuma esconder o problema real e abre a porta para qualquer usuário do sistema alterar o arquivo.
{: .danger }

## umask: as permissões padrão

Ao criar um arquivo, o sistema parte de `666` e, para diretórios, de `777`, e **subtrai** a `umask`. Com o valor comum `022`:

- arquivos nascem `644` (666 − 022);
- diretórios nascem `755` (777 − 022).

```bash
umask          # mostra a máscara atual
umask 077      # só o dono acessa o que criar nesta sessão
```

## Bits especiais

| Bit | Octal | Efeito |
| :-- | :-- | :-- |
| **SUID** | `4000` | O programa roda com as permissões do **dono do arquivo** |
| **SGID** | `2000` | Roda com as do grupo; em diretórios, novos arquivos herdam o grupo |
| **Sticky** | `1000` | Em diretórios, só o dono do arquivo pode apagá-lo (ex.: `/tmp`) |

Você reconhece o SUID por um `s` no lugar do `x` do dono, como no `passwd`, que precisa gravar em arquivos que usuários comuns não podem editar:

```console
$ ls -l /usr/bin/passwd
-rwsr-xr-x 1 root root 59976 nov  2 09:00 /usr/bin/passwd
```

## O ângulo da segurança

SUID dá poder extra a um programa; se ele permitir executar comandos arbitrários, pode virar um caminho de **escalada de privilégios**. Por isso, listar binários SUID é um passo clássico de enumeração em laboratórios — e uma boa verificação de auditoria em servidores:

```bash
find / -perm -4000 -type f 2>/dev/null
```

> Compare a lista com o que é esperado para a distribuição. Um binário SUID fora do comum merece uma explicação.
{: .tip }

## Resumo rápido

- Três públicos (dono, grupo, outros) × três permissões (`r`, `w`, `x`).
- Octal: `r`=4, `w`=2, `x`=1; some os valores de cada trio.
- Princípio do **menor privilégio**: dê só o necessário.
- SUID/SGID merecem atenção redobrada.
