# Motor genérico de cenas

Esta pasta é a primeira separação entre **motor** e **história**.

- `types.ts`: contrato dos dados de uma história, cenas, entidades, câmera e keyframes.
- `timeline.ts`: seleção de cena, interpolação suave de câmera/objetos e verificação das faixas de frames.
- `SceneRenderer.tsx`: renderizador inicial de cenas 3D declarativas.

## Regra de arquitetura

Uma história nova deve morar em `src/videos/<slug>/` e fornecer dados próprios. O motor em `src/core/` não deve importar arquivos de uma história específica.

## Limites desta primeira versão

- Primitivas 3D e personagens provisórios feitos com geometria simples.
- Animação por keyframes de posição, rotação e escala.
- Câmera com keyframes.
- Ainda não inclui transições entre cenas, personagens 2D ilustrados, sistema de assets, áudio ou os efeitos visuais avançados da referência.
- O renderizador ainda não foi instalado, compilado nem testado no Codespaces. Esta é uma estrutura inicial para revisão e validação, não uma pipeline pronta.
