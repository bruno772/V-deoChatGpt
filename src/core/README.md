# Motor genérico de cenas

Esta pasta separa **motor** e **história**.

- `types.ts`: contrato de histórias, cenas, entidades, materiais e keyframes.
- `timeline.ts`: seleção de cena, interpolação suave de câmera/objetos, crossfade A/B centralizado e verificação das faixas de frames.
- `SceneRenderer.tsx`: renderizador declarativo com primitivas 3D, personagem ilustrado provisório e materiais procedurais.

## Materiais reaproveitados

O renderizador pode receber `surface` em uma entidade:
- `grass`: grama pintada.
- `cobble`: pedras de caminho.
- `stone`: alvenaria de pedra.
- `wood`: tábuas.
- `brick`: tijolos.
- `roof`: telhas na cor-base da entidade.

Essas texturas usam os pintores já existentes em `templates/bridge/paint.ts`. O conteúdo visual é reutilizado; a história, o elenco, a cidade e a composição da ponte não são importados para vídeos novos.

## Regra de arquitetura

Uma história nova deve morar em `src/videos/<slug>/` e fornecer dados próprios. O motor em `src/core/` não deve importar arquivos de uma história específica. Recursos visuais genéricos podem ser reaproveitados de `templates/bridge/` depois de isolados e validados.

## Limites atuais

- O personagem ainda é um desenho 2D único em billboard; não tem rig, ciclo de caminhada articulado nem expressões animáveis.
- Os efeitos avançados de pós-processamento (color grading, profundidade de campo e granulação) ainda não estão conectados.
- Há transição crossfade A/B configurável por cena (`transitionIn`); cenas sem configuração continuam com corte seco. O sistema de áudio ainda não foi integrado.
- As texturas procedurais são uma primeira integração; precisam ser avaliadas em render real e ajustadas para cada material/escala.
- Execute `npm run typecheck` para verificar o TypeScript. O workflow `.github/workflows/validate.yml` também executa essa verificação no GitHub Actions.
