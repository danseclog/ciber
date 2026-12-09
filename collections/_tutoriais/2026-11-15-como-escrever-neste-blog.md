---
title: "Como escrever neste blog: guia de estilo e componentes"
description: "Referência rápida com front matter, blocos de código, destaques, tabelas, diagramas e tudo o que o tema oferece para escrever."
date: 2026-11-15
category: Meta
tags: [meta, markdown, guia]
sample: true
---

Esta página é, ao mesmo tempo, **tutorial e teste visual** do tema. Use-a como cola: copie o trecho que precisar.

## Criando uma publicação

Crie um arquivo `.md` na pasta do tipo desejado, com a data no nome: `AAAA-MM-DD-titulo-do-post.md`.

| Tipo | Pasta |
| :-- | :-- |
| Artigo | `collections/_posts/` |
| Write-up | `collections/_writeups/` |
| Fundamentos | `collections/_fundamentos/` |
| Tutorial | `collections/_tutoriais/` |
| Segurança digital | `collections/_seguranca_digital/` |

No topo do arquivo vai o **front matter**:

```yaml
---
title: "Título da publicação"
description: "Uma frase que aparece nas listas, nos buscadores e no topo."
date: 2026-12-09
category: Linux            # uma área ampla
tags: [linux, redes]       # tópicos específicos
featured: true             # opcional: aparece em "Destaques" na home
toc: false                 # opcional: esconde o sumário
---
```

## Blocos de código

Use cercas com a linguagem para ter realce de sintaxe e o botão **Copiar**:

```python
def hash_senha(senha: str) -> str:
    import hashlib
    return hashlib.sha256(senha.encode()).hexdigest()
```

Para **sessões de terminal**, use `console`. O botão copia só os comandos (sem o `$` e sem a saída):

```console
$ whoami
ana
$ uname -sr
Linux 6.8.0
```

Comandos soltos podem usar `bash`, `powershell`, `json`, `yaml`, `sql`, `diff` e dezenas de outras linguagens.

```diff
- PermitRootLogin yes
+ PermitRootLogin no
```

## Blocos de destaque

Adicione `{: .classe }` logo abaixo de uma citação:

```markdown
> Texto do aviso.
{: .tip }
```

Resultado, nos quatro estilos disponíveis:

> **Nota** para contexto adicional.
{: .note }

> **Dica** que economiza tempo.
{: .tip }

> **Atenção** para algo que pode dar errado.
{: .warning }

> **Perigo**: algo que pode causar dano real.
{: .danger }

Para trocar o rótulo, use `{: .tip data-label="Atalho" }`.

## Tabelas, listas e tarefas

| Ferramenta | Uso | Categoria |
| :-- | :-- | :-- |
| `nmap` | Descoberta de portas e serviços | Redes |
| `wireshark` | Análise de pacotes | Redes |
| `hashcat` | Recuperação de senhas por hash | Senhas |

- [x] Item concluído
- [ ] Item pendente

1. Lista numerada
2. Com vários passos
   - e subitens

## Texto, links e imagens

Texto com **negrito**, *itálico*, `código inline`, teclas como <kbd>Ctrl</kbd> + <kbd>C</kbd> e [links](https://jekyllrb.com/). Referências a outras páginas do blog usam o filtro `relative_url` para funcionar em qualquer endereço:

```markdown
[Veja o Nmap]({% raw %}{{ '/tutoriais/reconhecimento-com-nmap/' | relative_url }}{% endraw %})
![Descrição da imagem]({% raw %}{{ site.img | relative_url }}{% endraw %}/minha-imagem.png)
```

As imagens ficam na pasta `images/` na raiz do projeto.

<details>
<summary>Conteúdo recolhível</summary>

Útil para saídas longas, spoilers de write-up ou observações extras.

</details>

## Diagramas

Blocos `mermaid` viram diagramas automaticamente (a biblioteca só é baixada nas páginas que usam):

```mermaid
flowchart LR
    A[Reconhecimento] --> B[Enumeração]
    B --> C[Acesso inicial]
    C --> D[Escalada de privilégios]
```

## Fórmulas

Para matemática (por exemplo, em criptografia), ative `math: true` no front matter e escreva em LaTeX, como `$$ c = m^e \bmod n $$`.

## Boas práticas de escrita

> Escreva como se estivesse explicando para você mesmo de seis meses atrás. Mostre o raciocínio, não só o comando.
