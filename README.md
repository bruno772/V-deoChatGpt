# V-deoChatGpt — Shorts animados

Projeto para produzir Shorts verticais com histórias originais sobre temas variados, mantendo uma identidade visual consistente: personagens 2D expressivos em cenários 3D coloridos, contornos desenhados, iluminação cinematográfica, profundidade e câmera fluida.

**Idioma padrão:** português brasileiro · **Formato:** 9:16 · **Resolução-alvo:** 1080 × 1920 · **FPS:** 30 · **Duração-alvo:** aproximadamente 60 segundos.

## Estado atual

A adaptação está em andamento. A branch já tem uma primeira estrutura genérica de cenas, separada da história específica da ponte.

- [`SKILL.pt-BR.md`](SKILL.pt-BR.md): instruções para criar vídeos variados em português.
- [`PROJECT_STATUS.md`](PROJECT_STATUS.md): diagnóstico, decisões e validação pendente.
- [`src/core/`](src/core/): contrato de histórias, timeline e renderizador genérico com materiais procedurais reaproveitados da referência.
- [`src/videos/demo/story.ts`](src/videos/demo/story.ts): demonstração técnica neutra de duas cenas.
- [`templates/bridge/`](templates/bridge/): referência técnica visual original, ainda ligada à história da ponte.
- [`templates/audio/`](templates/audio/): ferramentas de áudio importadas.
- [`references/`](references/): estudos de estilo e relatórios técnicos.

## Composições disponíveis

- `GenericSceneDemo`: demonstração inicial do motor genérico, com cenário 3D, personagem ilustrado provisório, superfícies pintadas, keyframes e movimento de câmera.
- `BridgeReference`: composição antiga, mantida isolada como referência visual/técnica; não é o gerador genérico.

## Estado de validação

A estrutura genérica continua sendo um protótipo, não uma pipeline pronta nem um Short final. O usuário já instalou as dependências e abriu `GenericSceneDemo` no Codespaces. O renderizador agora reutiliza os pintores procedurais de grama, pedras, madeira e telhas da base original. Foi adicionado `npm run typecheck` e um workflow no GitHub Actions; a primeira execução do GitHub Actions concluiu com sucesso: instalação de dependências e `npm run typecheck` passaram.

O personagem ainda é provisório. Efeitos avançados, transições e sistema de áudio ainda não foram integrados, e a nova aparência precisa ser conferida em um render real.

## Como iniciar (depois de validar a instalação)

No terminal do Codespaces, na branch `setup/generic-ptbr-pipeline`:

```bash
npm install
npm run typecheck
npm run studio
```

No Remotion Studio, selecione `GenericSceneDemo` para conferir a estrutura inicial. Depois de conferir a prévia, o comando de render de teste é:

```bash
npm run render:demo
```

Não rode um render completo antes de confirmar que a prévia abre e que um teste curto funciona. O render vertical pode consumir memória e armazenamento consideráveis no Codespaces.

## Regras de produção

- Criar roteiro, personagens, cenários e cenas originais para cada tema.
- Não reutilizar automaticamente a ponte, os soldados ou a história do exemplo.
- Não colocar legendas ou texto na tela por padrão.
- Planejar narração, música e efeitos por vídeo; não presumir que já existem arquivos de áudio.
- Verificar fatos e guardar fontes quando o tema for factual.
- Só declarar um vídeo concluído depois de renderizar e verificar o arquivo final.

## Créditos e licença

Esta adaptação preserva os créditos e a licença MIT da base recebida de [Matheus Celtic](https://github.com/celticmatheus/claude-animated-shorts), que por sua vez credita [claude-animated-shorts, de Mr omi](https://github.com/mromidev/claude-animated-shorts). Consulte o arquivo [LICENSE](LICENSE) e mantenha os avisos de copyright ao redistribuir partes substanciais do código.
