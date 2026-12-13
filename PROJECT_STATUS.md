# Estado do projeto — V-deoChatGpt

## Objetivo
Construir um fluxo reutilizável para produzir Shorts animados sobre assuntos variados. Cada vídeo terá roteiro, personagens, cenários, cenas e movimentos próprios; a identidade visual será consistente, sem reutilizar a história do exemplo original como molde narrativo obrigatório.

## Branches
- `main`: preservada.
- `setup/import-animation-base`: importação original preservada.
- `setup/generic-ptbr-pipeline`: branch de adaptação em andamento.

## Diagnóstico da base
- `templates/bridge/` é uma produção específica sobre a ponte de Broughton, não um gerador genérico.
- `templates/bridge/story.ts` fixa 2.025 frames a 30 fps (67,5 segundos), com quinze tomadas e posições/câmeras ligadas àquela história.
- `world.ts` constrói e anima a ponte, o rio, a cidade, os elementos de cena e os personagens específicos da narrativa.
- `cast.ts` reutiliza o sistema de desenho em Canvas, mas importa diretamente personagens, expressões, posições e ações da história da ponte.
- `paint.ts`, `ink.ts`, `lensblur.ts`, `grade.ts`, `shade.ts` e `cardshade.ts` contêm técnicas visuais potencialmente reaproveitáveis, mas ainda precisam ser isoladas e testadas.
- `SKILL.md` original contém “English only”; as instruções adaptadas estão em `SKILL.pt-BR.md`.
- O código usa React, TypeScript/TSX, Remotion, Three.js, React Three Fiber e postprocessing.
- A importação original não continha `package.json`, configuração Remotion nem entry point `src/index.ts`.
- Os modelos Kenney são carregados como opcionais em `public/bridge/kenney/*.glb`; o carregador ignora arquivos ausentes, mas a biblioteca de modelos não está incluída.

## Decisões
- Idioma: português brasileiro.
- Formato: vertical 9:16, 1080 × 1920, 30 fps.
- Duração-alvo: cerca de 60 segundos; ajustar conforme a história.
- Sem legendas/textos na tela por padrão.
- Narração, música e efeitos planejados por vídeo.
- Personagens 2D expressivos em mundo 3D colorido, contornos desenhados, iluminação cinematográfica, profundidade e câmera fluida.
- Conteúdo original por vídeo; não copiar histórias, personagens ou tomadas do exemplo.
- Preservar créditos e licença MIT.

## Estrutura de projeto adicionada
- `src/core/types.ts`: contrato genérico de histórias, cenas, entidades e keyframes.
- `src/core/timeline.ts`: seleção de cenas, interpolação suave de câmera/objetos, crossfade A/B centralizado e verificação de intervalos.
- `src/core/SceneRenderer.tsx`: renderizador inicial declarativo em Three.js/React Three Fiber, com primitivas 3D e personagens ilustrados provisórios em cartões 2D.
- `src/videos/demo/story.ts`: demonstração técnica neutra com duas cenas, câmera e personagem animados.
- `src/Root.tsx`: registra `GenericSceneDemo` e mantém `BridgeReference` separada.
- `src/core/README.md`: descreve a separação entre motor e histórias e as limitações atuais.
- `package.json`, `tsconfig.json`, `remotion.config.ts`, `src/index.ts`, `.gitignore` e `public/README.md`: estrutura inicial do projeto Remotion.

## O que é genérico e o que ainda é referência
- A nova pasta `src/core/` não importa a história da ponte.
- A demonstração `src/videos/demo/` é apenas um teste estrutural, não um Short final.
- `templates/bridge/` continua preservado como referência visual/técnica. Não foi declarado como motor genérico.
- O renderizador genérico já conecta ink, profundidade de campo, bloom, tone mapping e color grading originais; granulação permanece desativada como na referência.
- O sistema de áudio ainda não foi integrado ao novo fluxo.
- O projeto agora tem `npm run typecheck` e um workflow do GitHub Actions para verificar TypeScript em pushes e pull requests.

## Validação
- O usuário já instalou as dependências no Codespaces e abriu o Remotion Studio.
- `GenericSceneDemo` foi aberto; a primeira versão foi considerada visualmente fraca pelo usuário.
- As texturas procedurais foram conectadas ao renderizador e aplicadas ao gramado, caminho, telhado, porta e varanda da demonstração.
- `npm run typecheck` passou no GitHub Actions (execução do commit `fbd3275`).
- Nenhum MP4 final foi renderizado e inspecionado após estas mudanças.
- A aparência final, desempenho WebGL e compatibilidade no Chromium do Codespaces ainda precisam de validação visual.

## Próximas etapas
1. Abrir esta branch no Codespaces e instalar dependências.
2. Corrigir erros reais de instalação/TypeScript e abrir `GenericSceneDemo` no Remotion Studio.
3. Executar `npm run typecheck` e corrigir eventuais erros apontados pelo compilador.
4. Renderizar uma amostra curta e revisar materiais, sombras, enquadramento e personagem.
5. Evoluir o sistema de personagens 2D e integrar gradualmente os efeitos reaproveitáveis da referência.
6. Criar o sistema de áudio por vídeo (narração, música e efeitos).
7. Só então produzir um primeiro Short original completo e executar QA.
