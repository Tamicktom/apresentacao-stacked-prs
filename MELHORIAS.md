# Melhorias e correções da apresentação

Revisão crítica do deck "Stacked PRs no GitHub" (dezembro de 2026). Os itens estão agrupados por tipo e ordenados por prioridade dentro de cada grupo.

> **Status (16/12/2026):** os itens deste documento foram implementados, com estas exceções:
>
> - **C6:** a convenção adotada foi `head → base`, e não `base ← head`.
> - **S1:** o simulador 1 foi mantido (não foi fundido com o 3), mas agora é controlado pelo teclado.
> - **V5:** a capa ainda não tem nome, evento e data.
> - **C7:** o item sobre apagar a branch base sem merge ficou de fora, porque não foi confirmado na documentação oficial.
> - **A1:** resolvido em 18/12/2026. O recurso saiu do preview: [disponibilidade geral desde 06/10/2026](https://blog.github.com/changelog/2026-10-06-stacked-pull-requests-generally-available/). Os textos do deck foram atualizados.
> - **Navegador:** testado em 18/12/2026 em Chrome headless (1920×1080): navegação pelas setas, encaixe dos slides e demos dos simuladores 2, 3 e 4.

**Prioridades:** 🔴 alta (erro factual ou lacuna que compromete a credibilidade) · 🟡 média (narrativa, didática) · 🟢 baixa (acabamento).

---

## Ordem sugerida de execução

1. [ ] Corrigir o slide 9 e o simulador 4 (estratégias de merge) — [C1](#c1), [C2](#c2)
2. [ ] Adicionar a seção sobre Stacked PRs nativo do GitHub — [A1](#a1)
3. [ ] Atualizar o slide de ferramentas — [A2](#a2)
4. [ ] Reduzir o contexto histórico a 1 slide e mover os simuladores para o apêndice — [N1](#n1)
5. [ ] Criar os slides "Quando NÃO usar" e "Como fatiar" — [N3](#n3), [N4](#n4)
6. [ ] Remover ou dar fonte aos números e corrigir as contradições — [C3](#c3) a [C6](#c6)
7. [ ] Mover o texto longo para speaker notes e ligar os simuladores às setas do teclado — [V1](#v1), [S5](#s5)

---

## 1. Atualidade do conteúdo

### <a id="a1"></a>A1 🔴 O deck ignora os Stacked PRs nativos do GitHub

- **Onde:** deck inteiro, especialmente os slides 9, 10, 11 e 12.
- **Problema:** o GitHub lançou suporte nativo a Stacked PRs (em preview), pela interface web, pela API e pela extensão `gh stack`. A apresentação ensina só o contorno manual (`rebase --onto` depois de squash, retarget via "Automatically delete head branches"), justamente o que a ferramenta nativa resolve.
- **O que a versão nativa faz, segundo a documentação:**
  - Mapa da stack no merge box; cada PR mostra só o diff da própria camada.
  - Mergear uma camada leva junto todas as camadas abaixo, numa operação atômica. Funciona com merge commit, squash e rebase.
  - Depois do merge, o restante da stack é rebaseado automaticamente e passa a ter como base a base da stack.
  - Revisões obrigatórias, status checks, CODEOWNERS e code scanning são avaliados contra a base da stack (normalmente `main`). Workflows de `pull_request` para `main` rodam em todos os PRs da stack.
  - Um rebase que não muda o diff mantém as aprovações, mesmo com "Dismiss stale pull request approvals" ligado.
  - Suporta merge queue.
- **Limitações a citar:** está em preview; todos os PRs precisam estar no mesmo repositório (sem stacks entre forks); sem suporte no GitHub Desktop; o histórico precisa ser linear (corrige-se com `gh stack rebase` + `gh stack push` ou com o botão "Rebase stack"); regras de bypass só valem para o PR da base; auto-merge exige que todos os PRs abaixo cumpram os requisitos de merge.
- **O que fazer:**
  - [ ] Criar uma seção "O jeito nativo hoje" (1 ou 2 slides), com comandos (`gh extension install github/gh-stack`, `gh stack submit`, `gh stack view`, `gh stack sync`, `gh stack rebase`) e as limitações.
  - [ ] Reposicionar os slides 5 a 10 como "o mecanismo por baixo / como fazer sem a ferramenta nativa".
  - [ ] Conferir o estágio exato do preview (privado ou público) no changelog do GitHub antes de apresentar: as fontes divergem.
- **Fontes:** [Stacked pull requests](https://docs.github.com/en/pull-requests/reference/stacked-pull-requests) · [Creating stacked pull requests](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-stacked-pull-requests) · [CLI commands](https://docs.github.com/en/pull-requests/reference/stacked-prs-cli-commands) · [gh stack](https://github.github.com/gh-stack/)

### <a id="a2"></a>A2 🔴 Slide de ferramentas desatualizado

- **Onde:** `src/data/slides.ts` (`ECOSYSTEM_TOOLS`), `src/components/slides/SlideEcosystem.tsx`.
- **Problemas:**
  - O Graphite foi comprado pelo Cursor (anúncio em 19/12/2025). Ele continua como produto independente, mas o card deveria mencionar isso.
  - Faltam o `gh stack` (nativo do GitHub) e o Sapling (`sl pr submit`, da Meta, com integração com o GitHub).
  - "ghstack / branchless — 1 commit = 1 PR" é impreciso: o modelo commit = PR é do ghstack (e do spr); o git-branchless é mais sobre smartlog e restack.
  - "Jujutsu — O futuro do empilhamento" é opinião apresentada como fato.
  - A recomendação final ("adote Graphite ou git-spice quando stacks de 4+ PRs virarem rotina") precisa considerar a opção nativa.
- **O que fazer:**
  - [ ] Adicionar o card do `gh stack` e torná-lo a primeira recomendação para quem usa GitHub.
  - [ ] Atualizar o card do Graphite (Cursor).
  - [ ] Avaliar incluir o Sapling; separar ghstack de git-branchless ou corrigir a descrição.
  - [ ] Reescrever a caixa "Quando usar Git puro vs CLI especializada?".
- **Fontes:** [TechCrunch](https://techcrunch.com/2025/12/19/cursor-continues-acquisition-spree-with-graphite-deal) · [Cursor blog](https://cursor.com/blog/graphite)

---

## 2. Erros técnicos e de conteúdo

### <a id="c1"></a>C1 🔴 "Rebase & Merge mantém os hashes" está errado

- **Onde:** `src/components/slides/SlideMergeStrategy.tsx` (card "3. A Armadilha do Squash & Merge").
- **Problema:** o texto diz que, com Rebase & Merge, "os hashes permanecem lineares". No GitHub, "Rebase and merge" **sempre** cria commits com SHAs novos (atualiza o committer). A estratégia que preserva os SHAs originais é **"Create a merge commit"**, que não aparece em nenhum lugar do deck.
- **Consequência real (fluxo manual):**
  - Merge commit: os commits do PR #1 viram ancestrais da `main`; o PR #2, depois do retarget, mostra só o próprio diff. Não precisa de restack.
  - Rebase & merge: o PR #2 continua carregando os commits antigos do PR #1 e precisa de rebase. Localmente o `git rebase` costuma descartar os commits equivalentes por patch-id, então o custo é menor que no squash.
  - Squash & merge: precisa de `rebase --onto`, porque o commit squash não tem o mesmo patch-id dos originais quando o PR tem vários commits.
- **O que fazer:**
  - [ ] Reescrever o card apresentando as três estratégias e o que cada uma exige da stack.
  - [ ] Mencionar que, na stack nativa ([A1](#a1)), o GitHub faz o rebase automaticamente nas três.

### <a id="c2"></a>C2 🔴 Simulador 4 (merge) com comportamento irreal

- **Onde:** `src/components/slides/SlideMergeSim.tsx`, `src/data/simulators.ts` (`MergeStrategy`, `MergeSimState`).
- **Problemas:**
  1. No modo "Rebase & Merge", o PR #2 segue direto, sem sincronização (herda o erro de [C1](#c1)).
  2. Não existe a opção "Create a merge commit".
  3. O merge fora de ordem mostra "Bloqueado!". O GitHub não bloqueia: ele mergeia o PR #3 dentro da `feat/api`, o código não vai para produção e o PR #2 engorda.
- **O que fazer:**
  - [ ] Adicionar `"merge"` ao tipo `MergeStrategy`, com fluxo limpo (sem restack).
  - [ ] Fazer o modo rebase exigir sincronização (com texto explicando que o custo é menor que no squash).
  - [ ] Trocar o "Bloqueado!" pela consequência real: o PR #3 aparece como mergeado em `feat/api`, o PR #2 passa a mostrar +335 linhas e a `main` não muda.
  - [ ] Opcional: modo "GitHub nativo", em que mergear um PR leva junto os de baixo e o restante é rebaseado sozinho.

### <a id="c3"></a>C3 🟡 "Rollbacks seguros… sem efeitos colaterais"

- **Onde:** `src/data/slides.ts` (`STACKED_BENEFITS`, item "🛡️ Rollbacks Seguros").
- **Problema:** numa stack é o contrário: reverter o PR #1 (schema) quebra o #2 e o #3, que dependem dele.
- [ ] Reescrever: o revert fica menor e mais fácil de entender, mas exige atenção às camadas que dependem dele. Ou trocar o benefício por outro (por exemplo, "histórico que conta a história da feature").

### <a id="c4"></a>C4 🟡 "PRs encadeados e independentes"

- **Onde:** `src/components/slides/SlideMonolithicProblem.tsx` (cabeçalho do card "Stacked PRs (Fatiados)").
- **Problema:** contradiz o slide 3, que define stacked PRs como "dependentes".
- [ ] Trocar para "3 PRs encadeados, cada um com um propósito".

### <a id="c5"></a>C5 🟡 Números sem fonte

- **Onde:**
  - `SlideMonolithicProblem.tsx`: "Tempo médio de review: 3–5 dias / 15–30 min", "Bugs encontrados: Baixa / Alta", "Revisar 150 linhas leva 10 minutos".
  - `alternatives/SlideSequentialPRsSim.tsx`: "6h codando vs 40h esperando", "87% de espera".
  - `alternatives/SlideEpicBranchSim.tsx`: "14 dias de drift", "3 conflitos".
- **Problema:** alguém da plateia vai perguntar de onde saíram. "Bugs encontrados: Baixa" ainda é ambíguo (poucos bugs ou baixa taxa de detecção?).
- [ ] Citar estudos reais (por exemplo, a pesquisa da SmartBear/Cisco sobre a eficácia da revisão cair depois de ~200–400 linhas; estudos do Google sobre code review moderno) **ou** marcar como "cenário ilustrativo".
- [ ] Trocar "Bugs encontrados" por "Taxa de detecção de defeitos".

### <a id="c6"></a>C6 🟡 A seta muda de sentido entre os slides

- **Onde:**
  - Capa (`SlideCover.tsx`, `COVER_STACK_ITEMS`) e simulador 1: `feat/db → main` (head → base).
  - Slide 3 (`SlideWhatAreStackedPRs.tsx`): `←` com o sentido de "aponta como base para".
  - Slide 7 (`SlideCodeReview.tsx`): `feat/api ← feat/ui` (base ← head, como na interface do GitHub).
- [ ] Escolher uma convenção (sugestão: `base ← head`, igual ao GitHub) e aplicar em todos os slides e simuladores.

### <a id="c7"></a>C7 🟡 Pegadinhas da stack manual que ficaram de fora

- **Onde:** slides 7 e 9, checklist (slide 12).
- **Faltam:**
  - [ ] Workflows com `on: pull_request: branches: [main]` **não rodam** em PRs com base `feat/db`. Solução: remover o filtro ou incluir `branches: ['**']`.
  - [ ] A proteção de branch e as revisões obrigatórias não valem para `feat/*`: dá para mergear o PR #3 na `feat/api` sem aprovação.
  - [ ] Cada force-push em cascata roda o CI de novo em todos os PRs e pode derrubar aprovações (com "Dismiss stale approvals" ligado).
  - [ ] **(Confirmar antes de colocar no slide)** Apagar a branch base sem mergear o PR fecha os PRs que dependem dela; o retarget automático só acontece quando a branch é apagada depois do merge.

### <a id="c8"></a>C8 🟢 Comandos "do jeito antigo" no slide 5

- **Onde:** `src/components/slides/SlideCascadeRebase.tsx`.
- **Problema:** `git checkout feat/ui && git rebase feat/api` só funciona porque o Git descarta o `c2` antigo por patch-id. Se houve resolução de conflito no `c2'`, o commit é duplicado. A dor real era o `git rebase --onto feat/api <hash-antigo-de-feat/api> feat/ui`, que exige lembrar o hash antigo.
- [ ] Trocar pelo comando com `--onto` (é o que mostra por que o `--update-refs` foi uma melhoria).
- [ ] Opcional: mostrar o fluxo com `git commit --fixup` + `git rebase -i --autosquash --update-refs main`.

### <a id="c9"></a>C9 🟢 Inconsistências nos dados

- [ ] Título do PR #3: "componente CheckoutForm" (`SIM3_META` em `src/data/simulators.ts`) vs "tela de checkout" (`SIM1_STEPS`). Unificar.
- [ ] A dica do botão "Edit" (trocar a base) está na coluna "Para o Revisor" do slide 7, mas é uma ação do autor. Mover.

---

## 3. Narrativa e estrutura

### <a id="n1"></a>N1 🟡 O tema principal demora demais para aparecer

- **Onde:** `src/components/slides/SlideAlternatives.tsx` e `src/components/slides/alternatives/*`.
- **Problema:** ordem atual: problema → 9 slides de contexto histórico (visão geral + 4 conceitos + 4 simuladores) → só então "O que são Stacked PRs?". Quase metade do deck passa antes de o assunto ser definido.
- **Decisão final:** os conceitos e simuladores voltaram para baixo do slide de visão geral, como slides verticais. Não há mais apêndice; `→` pula a seção quando o tempo aperta.
- [ ] Manter só o slide de visão geral (já é bom) no fluxo principal.
- [ ] Mover os 4 conceitos e os 4 simuladores para um apêndice no fim do deck, para usar em perguntas.

### <a id="n2"></a>N2 🟡 "Histórico" é o enquadramento errado

- **Problema:** feature flags e trunk-based não são coisa "de antes"; o próprio slide diz que são complementares. Patch series continua sendo o padrão no kernel Linux.
- [ ] Renomear a seção para "Alternativas ao PR gigante" e ajustar `eyebrow`, `subtitle` e textos em `HISTORICAL_WORKAROUNDS`.

### <a id="n3"></a>N3 🟡 Falta mostrar os custos: slide "Quando NÃO usar"

- **Problema:** o deck só mostra vantagens. Um público técnico confia mais quando os custos aparecem.
- [ ] Criar o slide com: rebases frequentes, stacks longas que apodrecem, CI multiplicado, carga cognitiva do revisor, mudanças pequenas que não precisam de stack, times sem o hábito de revisar rápido (a stack só anda se a base for revisada).
- [ ] Responder explicitamente: **"e se o revisor pedir para refazer o design do PR #1?"** (resposta: corrigir a base e fazer restack; às vezes vale descartar as camadas de cima).

### <a id="n4"></a>N4 🟡 Falta um slide "Como fatiar"

- **Problema:** o exemplo DB → API → UI é fatiamento horizontal. Um revisor olhando só o schema não sabe por que aquela coluna existe. Saber fatiar é a habilidade difícil, não os comandos do Git.
- [ ] Criar um slide com padrões: refactor preparatório antes da feature, fatias verticais quando possível, cada PR compilando e passando no CI sozinho, descrição explicando o "porquê" e linkando a camada seguinte.

### <a id="n5"></a>N5 🟡 Contradição entre o slide 3 e o simulador de feature flags

- **Onde:** `STACKED_BENEFITS` ("Entrega Incremental") e `alternatives/SlideFeatureFlagsSim.tsx`.
- **Problema:** o slide 3 vende "migrations já vão para a main enquanto a UI está em polimento", mas o simulador de flags pune exatamente isso (a multimoeda descoberta tarde quebra o PR #1, que já está em produção). Numa stack, mergear o PR #1 cedo cria o mesmo problema.
- [ ] Deixar explícito que a vantagem da stack é **poder adiar o merge** da base e corrigi-la com restack enquanto o desenho ainda está mudando, e mergear cedo quando a base estiver estável.

### <a id="n6"></a>N6 🟢 Tom promocional

- **Onde:** vários slides ("A magia só funciona…", "A Revolução Nativa", "Zero bloqueio", "100% Atualizado", "O pesadelo manual").
- [ ] Trocar por linguagem mais neutra. Um tom mais sóbrio aumenta a credibilidade.

---

## 4. Simuladores

### <a id="s1"></a>S1 🟡 Simulador 1 (construir stack) é o mais fraco

- **Onde:** `src/components/slides/SlideBuildStackSim.tsx`.
- **Problema:** são 3 botões que revelam conteúdo pronto, ou seja, um slide com animação.
- [ ] Opções: fundir com o simulador 3 (criar o PR e logo ver o diff dele) **ou** trocar por uma demo real/gravada no terminal.
- [ ] Opcional: usar `git switch -c` no lugar de `git checkout -b`.

### <a id="s2"></a>S2 🟢 Simulador 2 (rebase em cascata): adicionar o contraste

- **Onde:** `src/components/slides/SlideCascadeRebaseSim.tsx`.
- **Avaliação:** é o melhor do deck.
- [ ] Adicionar um caminho "rebase sem `--update-refs`" em que a `feat/api` fica apontando para o `c2` antigo e o PR #3 passa a mostrar o `c2` duplicado. É o contraste que mostra o valor da flag.

### <a id="s3"></a>S3 🟢 Simulador 3 (visão do revisor)

- **Onde:** `src/components/slides/SlideReviewerSim.tsx`.
- **Avaliação:** ótimo conceito, o "aha" mais forte da apresentação. Só tem a inconsistência de título de [C9](#c9).

### <a id="s4"></a>S4 🟡 Quantidade de simuladores

- **Problema:** são 8 simuladores no total (4 principais + 4 históricos). Cansa a plateia.
- [ ] Resolvido em boa parte por [N1](#n1) e [S1](#s1). Meta: 3 ou 4 simuladores no fluxo principal.

### <a id="s5"></a>S5 🟡 Simuladores dependem do mouse

- **Problema:** com um passador de slides ou só com as setas, o apresentador fica preso.
- [ ] Ligar os simuladores lineares (1, 2 e os históricos) aos *fragments* do Reveal, para a seta → avançar o passo (por exemplo, escutando os eventos `fragmentshown`/`fragmenthidden` e atualizando o estado do React).
- [ ] Manter os botões para quem quiser clicar e respeitar as regras do `AGENTS.md` (`data-prevent-swipe`, `blur()`, React declarativo).

---

## 5. Texto e visual

### <a id="v1"></a>V1 🟡 Texto demais e pequeno demais

- **Problema:** `text-xs` e `text-[11px]` por todo lado; os slides 5, 7 e 9 são parágrafos. Projetado, as últimas fileiras não leem. O deck não usa speaker notes em nenhum slide.
- [ ] Mover as explicações para `<aside className="notes">` (o Reveal mostra as notas na visão do apresentador, tecla `S`).
- [ ] Deixar no slide só títulos, diagramas e frases curtas; aumentar a fonte mínima (sugestão: 14 px na base de 1280×720).

### <a id="v2"></a>V2 🟢 Title Case em português

- **Exemplos:** "O Problema do PR Monolítico", "Como Mergear da Maneira Correta", "Checklist Prático para o Time".
- [ ] Usar maiúscula só no início dos títulos (padrão do pt-BR).

### <a id="v3"></a>V3 🟢 Emojis em excesso

- **Onde:** títulos dos benefícios (⚡🔍🧱🛡️), cards de ferramentas (🌿💎🌶️⚙️🥋), cabeçalhos.
- [ ] Trocar por Octicons (`src/components/icons/Octicons.tsx`) ou remover.

### <a id="v4"></a>V4 🟢 Mistura de idiomas nos status

- **Onde:** simulador 2 ("Synced", "Local ahead", "Rebased (local)").
- [ ] Imitar a interface do GitHub em inglês tudo bem; os status do próprio simulador devem ser consistentes (todos em pt-BR ou todos imitando o GitHub).

### <a id="v5"></a>V5 🟢 Capa

- **Onde:** `src/components/slides/SlideCover.tsx`.
- [ ] Adicionar o nome do apresentador, o evento e a data.
- [ ] Remover a tag `#stack`.

### <a id="v6"></a>V6 🟢 Encerramento

- **Onde:** `src/components/slides/SlideClosing.tsx`.
- **Problema:** ninguém marca caixinhas durante uma palestra.
- [ ] Trocar por um slide de encerramento: 3 lições principais, links (docs do `gh stack`, git-spice, este repositório) e o momento de perguntas.
- [ ] Se o checklist ficar, adicionar o item de CI ([C7](#c7)) e revisar o item 2 ("indispensável" é exagero: o retarget também acontece ao clicar em "Delete branch" depois do merge).

---

## Lembretes ao implementar

- Seguir o `AGENTS.md`: Bun para tudo, textos em pt-BR, código em inglês, ordem de imports de CSS, simuladores com `data-prevent-swipe=""` e `event.currentTarget.blur()`.
- Rodar `bun run typecheck` e `bun run build` depois de cada mudança.
- Não modificar `stacked_prs_no_github_apresenta_o_interativa.html`.
- Testar navegação normal, slides verticais (`↑ ↓`) e Overview (`O`) depois de mexer na estrutura.
