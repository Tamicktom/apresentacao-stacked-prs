# Roteiro: Stacked PRs no GitHub

Roteiro de fala para ensaiar, slide a slide, na ordem do deck. Duração estimada: **30 minutos** mais perguntas (ou 25, sem descer nos slides 3 e 16). No final há uma [versão curta](#versao-curta) de 13 minutos e [ideias para esticar](#versao-longa) se o seu horário for maior.

**Como ler**

- O texto em citação é a fala. Use como apoio para ensaiar, não para decorar palavra por palavra.
- **Ação** é o que fazer no teclado ou no mouse.
- **Guarde isto** é a única frase que precisa sair certa, mesmo que você improvise o resto.
- `[colchetes]` são trechos para você preencher.
- Os tempos foram calculados com 130 palavras por minuto mais uma folga para demos e pausas. Cronometre no ensaio e ajuste.

---

## A palestra em um minuto

Se você souber contar isto sem slide nenhum, a palestra está pronta:

> PR grande demora para ser revisado e é mal revisado. Stacked PRs quebram a feature em PRs pequenos, um apoiado no outro, e assim você continua trabalhando enquanto o primeiro é revisado. O preço é manter a pilha sincronizada: quando a base muda, tudo acima precisa de rebase. O Git resolve isso com `--update-refs`, e o GitHub, desde outubro de 2026, resolve quase tudo sozinho. Vale a pena quando a fila de review é o gargalo, e não vale para mudança pequena.

O arco: **dor** (2) → **o que já tentamos** (3) → **ideia** (4–5) → **construir** (6) → **manter** (7–8) → **revisar** (9–10) → **mergear** (11–12) → **deixar o GitHub fazer** (13–15) → **levar para o board** (16) → **quando não usar** (17) → **fechar** (18).

## Mapa de tempo

A coluna "Relógio" mostra onde o cronômetro deve estar quando você **sair** do slide. "Na tela" é o número do contador no canto do deck: ele conta também os oito slides abaixo do 3, então fica 8 à frente a partir do slide 4, e mais 3 a partir do 17, por causa dos slides abaixo do 16. Neste roteiro, "slide 6" é sempre o da coluna #.

| # | Na tela | Slide | Tempo | Relógio | Ideia |
|---:|---:|---|---:|---:|---|
| 1 | 1 | Capa | 1:00 | 1:00 | A dor |
| 2 | 2 | O problema do PR monolítico | 1:45 | 2:45 | O problema é o tamanho |
| 3 | 3–11 | Alternativas ao PR gigante | 4:15 | 7:00 | Já tentamos de outros jeitos |
| 4 | 12 | O que são Stacked PRs? | 1:30 | 8:30 | A base é a branch de baixo |
| 5 | 13 | Como fatiar uma feature | 1:30 | 10:00 | Onde cortar |
| 6 | 14 | Simulador 1: construindo uma stack | 1:15 | 11:15 | Só muda o `--base` |
| 7 | 15 | Atualizando a base | 1:30 | 12:45 | Um rebase, a partir do topo |
| 8 | 16 | Simulador 2: rebase em cascata | 1:45 | 14:30 | Com e sem a flag |
| 9 | 17 | Code review de stacked PRs | 1:00 | 15:30 | Olhe a base antes do diff |
| 10 | 18 | Simulador 3: a visão do revisor | 1:15 | 16:45 | Diff gigante é base errada |
| 11 | 19 | Como mergear sem quebrar a stack | 2:00 | 18:45 | O botão de merge importa |
| 12 | 20 | Simulador 4: fluxo de merge | 2:45 | 21:30 | Três demos, ponto alto |
| 13 | 21 | O jeito nativo hoje | 1:15 | 22:45 | É oficial |
| 14 | 22 | Stack manual vs. stack nativa | 1:00 | 23:45 | CI e proteção no modo manual |
| 15 | 23 | Ferramentas | 0:45 | 24:30 | Na dúvida, `gh stack` |
| 16 | 24–27 | Card é árvore, stack é linha | 2:30 | 27:00 | Dependência define a pilha, não o card pai |
| 17 | 28 | Custos e quando não usar | 1:45 | 28:45 | Stack não conserta time que não revisa |
| 18 | 29 | Para levar | 1:00 | 29:45 | Três frases e um pedido |

Depois do encerramento há um slide de apoio (19, na tela 30) com a stack real deste repositório. Ele não entra no tempo: use só se alguém pedir para ver uma stack de verdade.

**Pontos de controle:** decore só três. Saída do slide 3 em **7:00**, do slide 8 em **14:30** e do slide 12 em **21:30**. Se estiver mais de 2 minutos atrasado em algum deles, use os cortes da [versão curta](#versao-curta).

## Antes de começar

- [ ] `bun run build && bun run preview` (não depende do servidor de desenvolvimento)
- [ ] Abrir no navegador, `F` para tela cheia, notificações do sistema desligadas
- [ ] `S` abre a janela do apresentador, com notas, cronômetro e próximo slide. Deixe na sua tela e o deck no projetor. Se nada abrir, libere pop-ups para o endereço
- [ ] Clicar uma vez no deck, para o teclado funcionar nele
- [ ] Se você testou os simuladores antes, recarregue a página: isso zera todos
- [ ] **Mouse à mão:** os simuladores dos slides 10 e 12, e o segundo do slide 16, não avançam pela seta
- [ ] Capa: colocar seu nome, o evento e a data (hoje ela não tem)

| Tecla | O que faz |
|---|---|
| `→` / `←` | Avança e volta slides e também os passos dos simuladores 1 e 2. Nos slides 3 e 16, pula a seção inteira |
| `↓` / `↑` | Navega dentro dos slides 3 e 16 e nos passos dos simuladores deles |
| Espaço ou botão do passador | Avança por tudo em ordem, sem pular o que está embaixo |
| `O` | Visão geral, para pular direto para um slide |
| `S` | Janela do apresentador |
| `F` | Tela cheia |

---

# Roteiro slide a slide

## 1. Capa
**Tempo:** 1:00 · **Relógio na saída:** 1:00

**Objetivo:** criar a dor antes de explicar a solução.

> Quem aqui já abriu um PR e recebeu a aprovação em dois minutos… num PR de mil linhas?

**Ação:** espere as mãos ou os risos. Conte três segundos.

> Pois é. Ninguém leu aquilo. E a culpa não é de quem revisou: é do tamanho do PR.
>
> Eu sou `[seu nome]`, `[o que você faz, em uma frase]`. Hoje eu quero mostrar um jeito de quebrar esse PR gigante em pedaços pequenos sem ficar parado esperando cada pedaço ser aprovado. Isso se chama Stacked PRs. Vamos ver como montar, como manter, como revisar e como mergear. E, no final, quando é melhor não usar.

**Transição:** "Vamos começar pelo problema."

## 2. O problema do PR monolítico
**Tempo:** 1:45 · **Relógio na saída:** 2:45

**Objetivo:** todo mundo se reconhecer no lado esquerdo do slide.

> Esse é o PR que todo mundo conhece: checkout completo. Quase duas mil linhas, vinte e oito arquivos, banco, API e tela, tudo junto. Mais da metade é tela, porque tela é assim mesmo: muito código para pouca coisa aparecer.
>
> Três coisas acontecem com ele. Primeiro, ele fica parado, porque ninguém tem uma tarde livre. Segundo, quando alguém finalmente abre, cansa no meio e manda um "LGTM". Terceiro, e disso a gente fala pouco: quem escreveu fica sem saber o que fazer. Ou espera, ou continua empilhando código no mesmo PR, que fica ainda maior.

**Opcional:** conte um caso seu em até 30 segundos. `[um PR gigante que deu errado e o que aconteceu]`

> E tem um dado clássico sobre isso. Um estudo da SmartBear com um time da Cisco recomenda revisar de duzentas a quatrocentas linhas por vez. Acima disso, a capacidade de achar defeito cai. Não é lei da física, é ordem de grandeza. Esse PR tem cinco vezes o limite.
>
> Agora olhem o lado direito. É a mesma feature, as mesmas duas mil linhas, em seis PRs. Nenhum passa de quatrocentas, e cada um cabe entre duas reuniões. São duas pilhas de três, e a primeira é a que a gente vai montar hoje. E, se o desenho do banco estiver errado, alguém avisa no primeiro PR, antes de a tela existir.

**Guarde isto:** o problema não é a pessoa que revisa, é o tamanho do que ela recebe.

**Cuidado:** os tempos do rodapé são ilustrativos, não uma medição. Não cite como dado.

**Transição:** "Só que ninguém descobriu esse problema ontem. A gente já tentou resolver de vários jeitos."

## 3. Alternativas ao PR gigante
**Tempo:** 4:15 · **Relógio na saída:** 7:00

**Objetivo:** mostrar que cada alternativa resolve uma parte do problema. A stack entra em seguida como quem completa, não como quem substitui.

**Atenção:** esta seção desce. Use só `↓` (ou espaço, ou o botão de avançar do passador), inclusive nos passos dos simuladores. `→` pula direto para o slide 4.

> Antes da stack, vamos ver quatro jeitos que a gente já usa para fugir do PR gigante. Epic branch, PRs em série, revisar commit a commit e feature flag. Vou passar rápido por cada um, porque todos acertam em alguma coisa.

### Alternativa 1: epic branch

**Ação:** `↓` (conceito)

> O time cria uma branch longa só para a feature. Cada pedaço entra nela com um PR pequeno, e a main só recebe tudo no final.

**Ação:** `↓` (simulador) e `↓` (passo 1)

> Banco, API e tela revisados e mergeados. Mas na epic. São quase duas mil linhas fora da main.

**Ação:** `↓` (passo 2)

> Passam duas semanas, e os outros times continuaram entregando. A epic ficou para trás.

**Ação:** `↓` (passo 3)

> E, na hora de integrar: três conflitos e as duas mil linhas de uma vez. O PR gigante voltou, só mudou de data.

### Alternativa 2: PRs em série

**Ação:** `↓` (conceito)

> Abre um PR pequeno, espera o merge, e só então começa o próximo. O histórico fica lindo. O problema é o "espera".

**Ação:** `↓` (simulador) e `↓` quatro vezes, devagar, olhando as barras amarelas crescerem

> Duas horas de código… e fila. Mais duas horas… e fila. No final, seis horas escrevendo e quarenta esperando. Os números são inventados, mas acho que todo mundo aqui reconhece o desenho.

### Alternativa 3: commit a commit

**Ação:** `↓` (conceito)

> Um PR só, com os commits bem organizados, e a pessoa revisa um por um. É como o kernel do Linux trabalha até hoje. Só que o GitHub foi feito para revisar a branch, não o commit.

**Ação:** `↓` (simulador) e `↓` (passo 1)

> Chega um comentário no primeiro commit: faltou um índice.

**Ação:** `↓` (passo 2)

> Eu corrijo com rebase interativo e force-push. Os três hashes mudaram, e o comentário ficou como "Outdated".

**Ação:** clique em **3. Mergear só DB**

> E, se só o banco estiver aprovado, não dá para mergear só o banco. É tudo ou nada.

### Alternativa 4: feature flag

**Ação:** `↓` (conceito)

> Cada pedaço vai direto para a main, desligado. Das quatro, é a que eu mais recomendo, e continua valendo com stack.

**Ação:** `↓` (simulador) e `↓` duas vezes (passos 1 e 2)

> Banco na main, API na main, flag desligada. Produção segura.

**Ação:** `↓` (passo 3)

> Aí a tela precisa de multi-moeda, e o contrato muda. Só que a tabela e a API já estão em produção. São mais dois PRs só para corrigir.
>
> É aqui que a stack ajuda: ela deixa você validar o desenho inteiro antes do primeiro merge. E a flag controla quem vê depois.

**Guarde isto:** stack não substitui feature flag. As duas se complementam.

**Cuidado:** os dias, as horas e os conflitos dos simuladores são ilustrativos. Não cite como dado.

**Sem tempo?** Fique só no primeiro slide, com uma frase por card, e aperte `→`. Você leva um minuto e economiza 3:15.

**Transição:** "Então, o que é uma stack?"

**Ação:** `→` para sair (no último simulador, `↓` não faz mais nada).

## 4. O que são Stacked PRs?
**Tempo:** 1:30 · **Relógio na saída:** 8:30

**Objetivo:** a plateia entender o conceito de *base branch*. Todo o resto depende disso, então vá devagar.

> Uma stack é uma cadeia de PRs em que cada um aponta para o anterior, em vez de apontar para a main.

**Ação:** aponte para o diagrama, da direita para a esquerda.

> Aqui na direita está a main. O PR 1, do banco, aponta para a main, como qualquer PR. O PR 2, da API, não aponta para a main: ele aponta para a branch do PR 1. E o PR 3, da tela, aponta para a branch do PR 2.
>
> A seta, aqui e em todos os slides, quer dizer "é mergeado em".
>
> E por que isso importa? Porque o GitHub calcula o diff em relação à base. Se a base do PR 2 é a branch do PR 1, quem revisa o PR 2 vê só a API. O banco não aparece, porque já está na base.

**Ação:** pausa. É a ideia central da palestra.

> O que a gente ganha: continua trabalhando sem esperar, tem diffs com um assunto só, pode segurar o merge enquanto o desenho ainda muda, e tem reverts menores. Só um cuidado com esse último: se você reverter a base, quebra o que está em cima.

**Guarde isto:** a base do PR é a branch de baixo, não a main. É isso que deixa o diff limpo.

**Transição:** "A ideia é simples. A parte difícil é decidir onde cortar."

## 5. Como fatiar uma feature
**Tempo:** 1:30 · **Relógio na saída:** 10:00

**Objetivo:** dar um critério de corte que a pessoa use amanhã.

> Existem dois jeitos de cortar. À esquerda, por camada técnica: um PR de banco, um de API, um de tela. É o exemplo que eu vou usar hoje, porque é fácil de visualizar. Mas ele tem um defeito. Quem revisa a tabela de pedidos, sozinha, vê as colunas e não sabe para que elas servem.
>
> À direita, por comportamento. O primeiro PR é só uma arrumação do código, sem mudar nada do que ele faz. O segundo é o checkout mais simples que funciona: uma tabela mínima, um endpoint e um formulário. E o terceiro estende com multi-moeda e validações. Cada PR conta uma história completa. Quando der para escolher, prefira esse.
>
> E quatro regras que valem para os dois. Refactor vem antes e separado, porque código movido junto com regra nova esconde bug. Cada PR passa no CI sozinho: nada de "o próximo conserta". A descrição explica o porquê. E um propósito por PR, com poucas centenas de linhas.

**Guarde isto:** se você não consegue resumir o PR em uma frase sem usar "e", provavelmente são dois PRs.

**Transição:** "Chega de teoria. Vamos montar uma."

## 6. Simulador 1: construindo uma stack
**Tempo:** 1:15 · **Relógio na saída:** 11:15

**Objetivo:** mostrar que são comandos que todo mundo já conhece. Só muda o `--base`.

> À esquerda está o grafo do Git, no meio o terminal e à direita os PRs no GitHub. Começamos na main, sem nada.

**Ação:** `→` (PR #1)

> Primeiro PR, tudo normal: branch a partir da main, commit, push e `gh pr create` com base na main.

**Ação:** `→` (PR #2)

> Agora muda. Eu não voltei para a main. Criei a `feat/api` em cima da `feat/db`. E, na hora de abrir o PR, olhem o `--base`: `feat/db`. Essa é a diferença toda.

**Ação:** `→` (PR #3)

> E a tela, do mesmo jeito, em cima da API. Três PRs abertos, nenhum aprovado ainda, e eu não parei de trabalhar nenhuma vez.

**Guarde isto:** a única novidade é o `--base`.

**Transição:** "Bonito, né? Até alguém pedir uma mudança no PR 1."

**Ação:** `→` mais uma vez para sair (são 4 toques no slide inteiro).

## 7. Atualizando a base
**Tempo:** 1:30 · **Relógio na saída:** 12:45

**Objetivo:** explicar por que a pilha desalinha e apresentar o `--update-refs`.

> Essa é a situação real. Você já está no PR 3, feliz, e chega um comentário no PR 1: "falta um índice nessa tabela". Você corrige a `feat/db`. Só que a `feat/api` e a `feat/ui` foram criadas em cima da versão antiga. Elas não sabem que a base mudou.
>
> Antes do Git 2.38, você rebaseava uma branch de cada vez, anotando o hash antigo de cada uma. Com três branches já era chato. Com cinco, era receita para erro.
>
> Desde o Git 2.38 existe o `--update-refs`. Você vai na branch do topo, faz um rebase só, e o Git move todas as branches do meio junto. Um comando.
>
> E dá para deixar ligado para sempre com essa linha verde. Se for para tirar foto de um slide hoje, é deste: `git config --global rebase.updateRefs true`.
>
> Depois é dar push em todas as branches, com `--force-with-lease`. Ele é o force-push com cinto de segurança: se alguém subiu algo que você ainda não viu, ele recusa.

**Guarde isto:** um rebase só, a partir do topo, e todas as branches andam juntas.

**Transição:** "Vamos ver isso acontecendo."

## 8. Simulador 2: rebase em cascata
**Tempo:** 1:45 · **Relógio na saída:** 14:30

**Objetivo:** contrastar com e sem a flag. O contraste é o que fica na memória.

> A nossa stack está alinhada: `c1`, `c2` e `c3`, uma branch em cada.

**Ação:** `→` (aplica o fix)

> Entrou a correção na `feat/db`. Olhem o desenho: a `feat/db` andou, e as outras duas ficaram penduradas no commit antigo.

**Ação:** `→` (rebase com `--update-refs`)

> Um rebase, a partir da `feat/ui`. O Git recriou o `c2` e o `c3` em cima da correção e levou a `feat/api` junto. Reparem no apóstrofo: `c2` linha, `c3` linha. São commits novos, com hash novo.
>
> E se eu esquecer a flag?

**Ação:** clique em **Sem --update-refs**. Faça uma pausa para a plateia ler o aviso vermelho.

> A `feat/ui` foi para o lugar certo, mas a `feat/api` ficou para trás. Resultado: o PR 2 está velho, e o PR 3 agora mostra no diff código que é do PR 2. Ninguém recebe um erro. Só fica estranho no GitHub, e você perde uma tarde descobrindo por quê.

**Ação:** clique em **Com --update-refs** e depois `→` (push)

> Com a flag ligada, um push atualiza os três PRs de uma vez.

**Guarde isto:** sem a flag não aparece erro nenhum. A pilha só fica errada em silêncio.

**Transição:** "A pilha está em pé. Agora alguém precisa revisar isso."

**Ação:** `→` para sair (4 toques no total, fora os cliques).

## 9. Code review de stacked PRs
**Tempo:** 1:00 · **Relógio na saída:** 15:30

**Objetivo:** deixar claro que é um combinado entre duas pessoas.

> Stack sem combinado só transfere a confusão para quem revisa. Então, quem escreve faz três coisas. Numera o título: um de três, dois de três, três de três. Aponta a base certa. E coloca na descrição uma tabelinha com a pilha, para a pessoa saber onde está.
>
> Quem revisa também faz três. Começa de baixo, porque, se a base mudar, o que está em cima muda junto. Olha a base antes de olhar o diff. E comenta só aquela camada: não adianta pedir a tela no PR do banco, ela está dois PRs acima.
>
> E, se a base estiver errada, calma: é o botão "Edit" do lado do título, dois cliques.

**Guarde isto:** olhe a base antes de olhar o diff.

**Transição:** "E por que eu insisto tanto em olhar a base? Por causa disto."

## 10. Simulador 3: a visão do revisor
**Tempo:** 1:15 · **Relógio na saída:** 16:45

**Objetivo:** mostrar o erro mais comum de quem está começando.

**Atenção:** este simulador é só no mouse. Se apertar `→`, você sai do slide.

> Esse é o PR 2, com a base certa. Dois arquivos, trezentas linhas, tudo de API. Agora, a pessoa esqueceu de trocar a base e deixou na main.

**Ação:** clique em **Erro: main**

> Quatro arquivos. O código do banco, que é do PR 1, vazou para cá. E no PR 3?

**Ação:** clique na aba **[3/3] Tela de checkout**

> Seis arquivos, oitocentas e vinte linhas. Só dois desses arquivos são deste PR. A gente fez todo o trabalho de separar e juntou tudo de novo, por causa de um campo.

**Ação:** clique em **Corrigir base**

> Dois cliques, e volta a ser um PR de trezentas e oitenta linhas.

**Guarde isto:** um diff gigante numa stack quase sempre é base errada.

**Transição:** "Tudo revisado e aprovado. Falta a parte em que mais gente se machuca: o merge."

## 11. Como mergear sem quebrar a stack
**Tempo:** 2:00 · **Relógio na saída:** 18:45

**Objetivo:** explicar por que o método de merge muda o trabalho que sobra. É o slide mais denso: respire.

> Três coisas. A primeira: a ordem é de baixo para cima. E atenção, porque muita gente acha que o GitHub impede o contrário. Nesse fluxo manual, ele não impede.
>
> A segunda: quando você mergeia o PR 1 e apaga a branch dele, o GitHub troca sozinho a base do PR 2 para a main. Mas só quando a branch é apagada. Por isso vale ligar essa opção de apagar automaticamente.
>
> E a terceira, que é a que mais surpreende: o botão de merge que o seu time usa muda tudo.
>
> Com merge commit, os commits originais entram na main com o mesmo hash. O Git reconhece que eles já estão lá, e o PR 2 segue limpo.
>
> Com rebase, o GitHub recria os commits com hash novo. Você precisa de um rebase, mas é simples, porque o Git percebe que o conteúdo é igual e descarta a repetição.
>
> Com squash, que é o que muito time usa, os commits do PR 1 viram um só. O Git olha para o PR 2, vê os commits antigos e não liga uma coisa à outra. Aí você precisa do `rebase --onto`, que diz: "pega só o que vem depois da `feat/db` e coloca em cima da main".

**Guarde isto:** merge commit não dá trabalho, rebase dá pouco, squash precisa de `--onto`.

**Transição:** "Vamos quebrar isso de propósito."

## 12. Simulador 4: fluxo de merge
**Tempo:** 2:45 · **Relógio na saída:** 21:30

**Objetivo:** o ponto alto da palestra. São três demos. Ensaie até não precisar procurar os botões.

**Atenção:** só no mouse. `→` sai do slide.

### Demo A: fora de ordem (modo Merge commit)

> Três PRs aprovados. O que acontece se eu for apressado e mergear o PR 3 primeiro?

**Ação:** clique em **Merge commit #3**

> O GitHub deixou. Ficou roxinho, "Merged". Só que olhem onde: em `feat/api`. A main continua parada. Nada foi para produção. E o PR 2, que tinha trezentas linhas, agora tem seiscentas e oitenta, depois de aprovado.

**Ação:** clique em **Resetar** e depois em **Merge commit #1**

> Agora de baixo para cima. O PR 1 entrou na main. Mas olhem a base do PR 2: continua `feat/db`, uma branch que já foi mergeada. Se eu clicar em merge agora, ele vai para lá, e não para a main.

**Ação:** clique em **Delete branch** no PR #1

> Apaguei a branch, e o GitHub trocou a base do PR 2 para a main, sozinho. É esse botão que muita gente ignora.

**Ação:** **Merge commit #2**, **Delete branch**, **Merge commit #3**

> E segue assim até o topo. Nenhum rebase.

### Demo B: squash

**Ação:** clique em **Squash**, depois em **Squash & merge #1** e em **Delete branch**

> Agora o mesmo com squash. O PR 1 entrou, virou o `S1`, e a base do PR 2 já é a main. Só que ele ficou amarelo, com quatrocentas e quarenta linhas em vez de trezentas: ainda carrega os commits antigos do banco.

**Ação:** clique em **rebase --onto** no PR #2

> Um `rebase --onto`, um force-push, e pode seguir. E isso se repete a cada merge da pilha. Agora imaginem fazer isso toda semana.

### Demo C: nativo

**Ação:** clique em **gh stack (nativo)** e depois em **Merge #1–#2**

> Último modo. Eu clico direto no PR 2. Entraram o 1 e o 2 juntos, e o PR 3 já foi rebaseado e já aponta para a main. Eu não digitei nada.

**Ação:** pausa de dois segundos.

**Guarde isto:** "Eu não digitei nada."

**Transição:** "E isso não é um produto de terceiros. Já está no GitHub."

## 13. O jeito nativo hoje
**Tempo:** 1:15 · **Relógio na saída:** 22:45

**Objetivo:** contar a novidade. Para boa parte da plateia, é aqui que a palestra vira algo prático.

> Desde seis de outubro de 2026, Stacked PRs são um recurso oficial do GitHub, disponível para todo mundo, em todos os planos do github.com.
>
> Na tela do PR aparece o mapa da pilha, dizendo em que camada você está. Se você mergeia um PR do meio, os de baixo vão junto, como uma operação só. Os de cima são rebaseados sozinhos. E as regras da main, como review obrigatório, CI e CODEOWNERS, valem para todos os PRs da pilha, não só para o primeiro.
>
> Dá para fazer tudo pelo site. Mas, no terminal, é a extensão `gh stack`. Você instala com uma linha, e os comandos do dia a dia são `submit`, para criar e atualizar os PRs, e `sync`, para sincronizar tudo.
>
> As limitações: todas as branches precisam estar no mesmo repositório, então fork não funciona. E não tem suporte no GitHub Desktop.

**Guarde isto:** é oficial, está em todos os planos do github.com e faz o rebase por você.

**Transição:** "Então por que eu passei quinze minutos falando de rebase?"

## 14. Stack manual vs. stack nativa
**Tempo:** 1:00 · **Relógio na saída:** 23:45

**Objetivo:** justificar a primeira metade da palestra e alertar para as duas armadilhas do modo manual.

> Porque é o que roda por baixo. Quando der conflito, e vai dar, você precisa saber o que a ferramenta estava tentando fazer.
>
> Não vou ler a tabela. Só duas linhas, para quem for fazer na mão. CI: se o seu workflow só roda em PR para a main, ele simplesmente não roda nos PRs 2 e 3. Não aparece vermelho. Não aparece nada. E proteção de branch: as regras da main não valem para a `feat/api`. Dá para mergear nela sem aprovação nenhuma.
>
> A coluna da direita resolve as duas.

**Guarde isto:** no modo manual, confira se o CI está mesmo rodando nos PRs do meio.

**Transição:** "E, se você não puder ou não quiser usar o nativo, tem opção."

## 15. Ferramentas
**Tempo:** 0:45 · **Relógio na saída:** 24:30

**Objetivo:** ajudar a escolher. Não é para ler os seis cards.

> Para quem está no GitHub, comece pelo `gh stack`. Se não puder instalar nada, Git puro com aquela configuração dá conta de pilhas curtas. Se você usa GitLab, olhe o git-spice. Se quer um painel de review mais completo, o Graphite, que foi comprado pelo Cursor. Os outros dois são para quem quer ir mais longe e mudar o próprio jeito de versionar.

**Guarde isto:** na dúvida, `gh stack`.

**Transição:** "Ferramenta escolhida. E como isso encaixa no board do time?"

## 16. Card é árvore, stack é linha
**Tempo:** 2:30 · **Relógio na saída:** 27:00

**Objetivo:** responder "e como isso encaixa no nosso board?" antes que alguém pergunte.

**Atenção:** esta seção desce, como a do slide 3. Use `↓`. `→` pula para o slide 17.

> Na segunda-feira, vocês não vão abrir o Git, vão abrir o board. E lá tem card pai, filho e neto. A tentação é copiar o desenho: uma branch para cada card. Só que card é árvore, e stack é linha. O card diz o que faz parte do quê. A stack diz o que precisa do quê.

**Ação:** `↓` (simulador) e `↓` (passo 1)

> É o mesmo checkout do começo. Marquei quem bloqueia quem, e a pilha já apareceu: banco, API, tela.

**Ação:** `↓` três vezes, devagar

> O card filho vira a stack, e cada neto vira um PR. A primeira entra na main, e a segunda começa da main. O card pai não ganhou branch nenhuma.

**Ação:** `↓` (simulador de dependência). **No mouse:** "A UI precisa da API?" → **Não**; depois "A API precisa do DB?" → **Não**

> E se a tela usar um mock? Ela sai da pilha. E se ninguém depender de ninguém? Três PRs paralelos, sem stack. Ser irmão no board não é motivo para empilhar.

**Ação:** `↓` (simulador do card pai) e `↓` três vezes

> E se eu criar uma branch para o card pai? Os mesmos seis PRs, revisados do mesmo jeito. Só que, no final, sobra um merge de duas mil linhas. É a epic branch de novo, com outro nome.

**Guarde isto:** o card pai diz o que entregar; a dependência entre os filhos diz o que empilhar.

**Transição:** "Agora a parte que quem vende ferramenta não conta."

## 17. Custos e quando não usar
**Tempo:** 1:45 · **Relógio na saída:** 28:45

**Objetivo:** ganhar credibilidade. É o slide que separa uma palestra técnica de uma propaganda.

> Stack tem custo. Cada mudança na base mexe em tudo que está em cima. Cada vez que isso acontece, o CI roda de novo em todos os PRs. E quem revisa precisa entender a ordem.
>
> Quando não vale a pena? Se a mudança cabe num PR pequeno, abra um PR pequeno. Se a pilha passou de três ou quatro, ela começa a apodrecer, porque a main anda e você só resolve conflito. E, principalmente, se o seu time demora uma semana para revisar qualquer coisa, stack não resolve. Você só vai ter três PRs parados em vez de um.
>
> Duas perguntas que sempre aparecem. "E se mandarem refazer o PR 1?" Você corrige e propaga. Mas, se o desenho mudou muito, jogue fora os de cima e refaça. Dói menos do que resolver o mesmo conflito três vezes.
>
> E "quando eu mergeio a base?" Quando ela estiver estável. A vantagem da stack é justamente poder segurar. Se você mergeou a tabela cedo e depois descobriu que precisava de multi-moeda, agora é mais uma migration em produção.

**Guarde isto:** stack acelera um time que revisa. Não conserta um time que não revisa.

**Transição:** "Então, o que levar daqui?"

## 18. Para levar
**Tempo:** 1:00 · **Relógio na saída:** 29:45

**Objetivo:** três frases e um pedido concreto.

> Três coisas. Um: PRs pequenos, um propósito cada, de baixo para cima. Dois: saiba qual botão de merge o seu time usa, porque ele decide quanto trabalho sobra. Ou deixe o GitHub fazer isso. Três: stack tem custo, então use quando a fila de review for o gargalo.
>
> E um pedido: não adote isso no time inteiro na segunda-feira. Pegue a próxima feature que ia virar um PR de mil linhas, quebre em dois ou três e veja como foi o review. Só uma feature.
>
> O checklist e os links estão aí na tela. Valeu por ouvirem até aqui. Perguntas?

**Ação:** deixe este slide na tela durante as perguntas. Os links e o checklist ficam visíveis para foto.

---

# Perguntas prováveis

Ensaie em voz alta as cinco primeiras. Se não souber alguma, "não sei, mas anoto e te respondo" é uma boa resposta.

**1. Isso não é só trunk-based com PR pequeno?**
> É parecido, e combina. A diferença é a dependência: no trunk-based, cada pedaço entra na main antes do próximo. Na stack, você constrói o próximo sem esperar o merge do anterior.

**2. Meu time usa squash. Posso usar stack?**
> Pode. Na mão, você faz um `rebase --onto` depois de cada merge. Com o recurso nativo, o GitHub rebaseia o resto sozinho, e o squash cria um commit por PR.

**3. Todo merge com squash precisa mesmo de `--onto`?**
> Se o PR tinha um commit só, um rebase normal costuma bastar, porque o conteúdo do commit é igual e o Git descarta a repetição. Com vários commits, precisa do `--onto`.

**4. E quando dá conflito no meio da pilha?**
> O rebase para na camada do conflito. Você resolve, continua, e o resto segue. No nativo é `gh stack rebase --continue`, ou `--abort` para voltar tudo. Vale ligar também o `rerere` do Git, que lembra como você resolveu um conflito repetido.

**5. Force-push não é perigoso?**
> Em branch compartilhada, é. Por isso `--force-with-lease`, e só nas suas branches de feature, nunca na main. Se duas pessoas mexem na mesma camada, combinem antes.

**6. Quantos PRs por pilha?**
> Dois ou três é confortável. Acima de quatro eu procuraria um jeito de mergear a base antes.

**7. O CI não fica caro?**
> Fica mais caro, sim. Cancele execuções antigas quando chega um push novo e deixe os testes pesados para o momento do merge. O GitHub tem um guia só sobre CI em stacks.

**8. Funciona com GitHub Enterprise Server?**
> O anúncio de outubro diz que vai chegar numa próxima versão do Enterprise Server. No github.com já está em todos os planos. `[confirme na semana da apresentação]`

**9. E se eu apagar a branch da base sem mergear?**
> No PR comum, o risco é o GitHub fechar o PR que dependia dela. Na stack nativa, o anúncio diz que ele troca a base em vez de fechar.

**10. Há dados de que isso melhora alguma coisa?**
> O GitHub divulgou que repositórios usando stacks tiveram 9% mais código mergeado do que repositórios comparáveis. É dado do próprio GitHub, que tem interesse no assunto, então leia com esse filtro.

**11. Qual a diferença para Epic branch, PRs em série, patch series ou feature flags?**
Responda em uma frase e, se houver interesse, volte ao simulador: `O`, clique no slide e siga.

| Alternativa | Resposta em uma frase | Na tela |
|---|---|---|
| Epic branch | Os PRs são pequenos, mas o merge final continua gigante. | 5 |
| PRs em série | O código fica limpo, mas você passa o tempo esperando. | 7 |
| Commit a commit | Ótimo no Linux e no Gerrit. No GitHub não dá para mergear só um dos commits. | 9 |
| Feature flags | Combina com stack: a stack valida o desenho, a flag controla quem vê. | 11 |

# Se algo der errado

| Problema | O que fazer |
|---|---|
| A seta não responde | Clique numa área vazia do slide e tente de novo. |
| Saiu do simulador 3 ou 4 sem querer | `←` volta, e o estado continua onde estava. |
| Se perdeu numa demo | **Resetar** e recomece: "vamos fazer de novo, com calma". |
| Um simulador travou | Pule: "o resultado é este" e conte com a frase do **Guarde isto**. |
| A página recarregou | Ela volta para a capa. `O`, clique no slide certo e siga. |
| Deu branco | Leia o título do slide em voz alta. Ele quase sempre puxa a fala. |
| Saiu do slide 3 ou do 16 sem querer | `←` volta para onde você estava na seção. |
| Está atrasado antes do slide 3 | Fale só o primeiro slide da seção e aperte `→`. |
| Está atrasado depois dele | No 16, fale só o primeiro slide e aperte `→`. Se não bastar, corte os slides 15 e 14, nessa ordem. Nunca corte o 17. |

<a id="versao-curta"></a>

# Versão curta (13 minutos)

| # | Slide | Tempo | O que muda |
|---:|---|---:|---|
| 1 | Capa | 0:45 | Igual, com a apresentação em uma frase |
| 2 | O problema do PR monolítico | 1:15 | Sem o caso pessoal |
| 4 | O que são Stacked PRs? | 1:30 | Completo |
| 5 | Como fatiar uma feature | 1:00 | Só a comparação, sem as quatro regras |
| 6 | Simulador 1: construindo uma stack | 1:00 | Completo, falando menos |
| 8 | Simulador 2: rebase em cascata | 2:00 | Completo. Explique o `--update-refs` aqui, já que o 7 saiu |
| 10 | Simulador 3: a visão do revisor | 1:00 | Vá direto para o erro no [3/3] |
| 12 | Simulador 4: fluxo de merge | 1:45 | Demos A e C. Pule a B |
| 13 | O jeito nativo hoje | 1:00 | Completo, sem os comandos |
| 17 | Custos e quando não usar | 1:00 | Sem as duas perguntas |
| 18 | Para levar | 0:45 | Completo |
| | **Total** | **13:00** | |

Pule os slides 3, 7, 9, 11, 14, 15 e 16. Passe por eles com `→` sem comentar (no 3 e no 16, um toque pula a seção inteira), ou use `O` para saltar.

Na versão curta, a frase de transição do slide 4 vira: "Vamos montar uma."

<a id="versao-longa"></a>

# Se você tiver 40 minutos ou mais

Não fale mais devagar para preencher: acrescente conteúdo, nesta ordem.

1. **Seu caso real no slide 2** (1 a 2 min). É o que mais prende a plateia.
2. **Modo Rebase no simulador 4** (2 min), entre as demos A e B. Clique em **Rebase**, **Rebase & merge #1**, **Delete branch** e **rebase --update-refs** no PR #2: "mesmo trabalho do squash, só que mais barato, porque o Git descarta a repetição".
3. **A armadilha do "Delete branch"** (1 min), logo depois da demo A. **Resetar**, **Merge commit #1** e, sem apagar a branch, **Merge commit #2**: "está escrito Merged, e o código não está na main".
4. **Demonstração real do `gh stack`** (5 min) num repositório de teste. Só se você ensaiou e tem um vídeo gravado de reserva.
5. **Perguntas** (10 min ou mais).

# Plano de ensaio

1. **Leitura (1x).** Leia tudo em voz alta, sem slides. Troque qualquer frase que você não falaria. Preencha os `[colchetes]`.
2. **Só as demos (3x).** Slides 3, 6, 8, 10, 12 e 16, até os cliques saírem sem olhar o roteiro.
3. **Por blocos.** Ensaie 1–3, 4–6, 7–10, 11–12 e 13–18 separados. Se um bloco travar, repita só ele.
4. **Corrido (2x).** Com cronômetro, em pé, sem parar para corrigir. Anote onde passou do tempo.
5. **Gravado (1x).** Grave a tela e a voz. Procure trechos lidos, pausas que faltaram e vícios de linguagem.
6. **Com alguém (1x).** Peça três perguntas difíceis no final.

**Abertura e fechamento são os únicos trechos para decorar.** O resto pode variar, desde que as frases do **Guarde isto** saiam.

### Registro dos ensaios

| Data | Tempo total | Saída do 3 | Saída do 8 | Saída do 12 | O que ajustar |
|---|---|---|---|---|---|
| | | | | | |
| | | | | | |
| | | | | | |

# Para conferir na semana da apresentação

- [ ] O que mudou nos stacked PRs nativos: [anúncio de 06/10/2026](https://blog.github.com/changelog/2026-10-06-stacked-pull-requests-generally-available/) e [documentação](https://docs.github.com/en/pull-requests/reference/stacked-pull-requests)
- [ ] Se o auto-merge de stacks, que em outubro ainda estava sendo liberado aos poucos, já chegou a todos
- [ ] Se o GitHub Enterprise Server já tem suporte (se a plateia usar)
- [ ] Fonte do dado de review: [SmartBear](https://smartbear.com/learn/code-review/best-practices-for-peer-code-review/)
