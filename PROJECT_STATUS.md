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
- `SKILL.md` original contém “English only”; as instruções adaptadas estão em `SKILL.pt-BR.md`.
- O código usa React, TypeScript/TSX, Remotion, Three.js, React Three Fiber e postprocessing.
- A importação original não continha `package.json`, configuração Remotion nem entry point `src/index.ts`.
- Os modelos Kenney são carregados como opcionais em `public/bridge/kenney/*.glb`; o carregador ignora arquivos ausentes, mas a biblioteca de modelos não está incluída.

## Decisões
- Idioma: português brasileiro.
- Formato: vertical 9:16, 1080 × 1920, 30 fps.
- Duração-alvo: cerca de 60 segundos; ajustar conforme a história.
- Sem legendas/textos na tela por padrão.
- Narração e desenho de som planejados por vídeo.
- Personagens 2D expressivos em mundo 3D colorido, contornos desenhados, iluminação cinematográfica, profundidade e câmera fluida.
- Conteúdo original por vídeo; não copiar histórias, personagens ou tomadas do exemplo.
- Preservar créditos e licença MIT.

## Estrutura inicial adicionada nesta branch
- `package.json`: manifesto com versões exatas iniciais de Remotion, React, Three.js e React Three Fiber.
- `tsconfig.json`: configuração inicial de TypeScript.
- `remotion.config.ts`: configuração inicial do render, com concorrência limitada a 2.
- `src/index.ts` e `src/Root.tsx`: entrada Remotion e composição técnica `BridgeReference`.
- `.gitignore` e `public/README.md`.

As versões foram escolhidas a partir das versões estáveis publicadas nos registros dos pacotes no momento da configuração. Ainda precisam ser validadas com `npm install`, compilação e render real.

## Próximas etapas
1. Instalar as dependências e corrigir incompatibilidades reais.
2. Renderizar um quadro de referência para validar WebGL/Chromium.
3. Separar o motor visual reutilizável da história da ponte.
4. Definir um formato de dados de cenas para histórias novas.
5. Adaptar narração, música e efeitos por vídeo.
6. Renderizar um teste curto original e executar QA.

## Validação
Ainda não há render de teste nesta branch. Nenhuma etapa de renderização foi declarada como concluída.
