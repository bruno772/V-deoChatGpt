# Estado do projeto — V-deoChatGpt

## Objetivo
Construir um fluxo reutilizável para produzir Shorts animados sobre assuntos variados. Cada vídeo terá roteiro, personagens, cenários, cenas e movimentos próprios; a identidade visual será consistente, sem reutilizar a história do exemplo original como molde narrativo obrigatório.

## Base importada
A branch `setup/import-animation-base` contém a base de código e os templates de `claude-animated-shorts`, com os arquivos de estudo e a licença MIT preservados. A adaptação está sendo feita nesta branch, sem alterar `main` nem a branch de importação.

## O que a inspeção confirmou
- O template `templates/bridge/` é uma produção específica sobre a ponte de Broughton, não um gerador genérico.
- `templates/bridge/story.ts` fixa 2.025 frames a 30 fps (67,5 segundos), com quinze tomadas e posições/câmeras ligadas àquela história.
- `SKILL.md` contém a regra “English only”, incompatível com a produção planejada em português brasileiro.
- O código usa React, TypeScript/TSX, Remotion, Three.js, React Three Fiber e postprocessing.
- O repositório importado não contém `package.json`, configuração Remotion nem entry point `src/index.ts`; portanto, ainda não é um projeto pronto para instalar/renderizar.
- Os modelos Kenney são carregados como opcionais em `public/bridge/kenney/*.glb`; a ausência deles não deve ser confundida com uma biblioteca de assets completa.

## Decisões de adaptação
- Idioma de produção: português brasileiro.
- Formato padrão: vertical 9:16, 1080 × 1920, 30 fps.
- Duração-alvo: cerca de 60 segundos; pode variar conforme o assunto e o roteiro.
- Sem legendas/textos na tela por padrão; só incluir quando solicitado ou quando forem essenciais à compreensão.
- Narração e desenho de som serão planejados por vídeo; não presumir que uma voz ou trilha já esteja configurada.
- Manter personagens 2D expressivos em mundo 3D colorido, contornos desenhados, iluminação cinematográfica, profundidade e movimentos de câmera suaves.
- Não copiar histórias, personagens ou tomadas do exemplo. Reaproveitar o sistema visual e técnico, criando conteúdo original.
- Preservar os créditos e a licença MIT da base original.

## Próximas etapas
1. Separar os elementos reutilizáveis da história da ponte.
2. Criar a estrutura mínima do projeto Remotion e fixar versões compatíveis das dependências.
3. Adaptar a composição para receber dados de roteiro/cenas em vez de depender de uma história fixa.
4. Verificar dependências de assets e caminhos de áudio.
5. Renderizar um teste curto, corrigir erros reais e só então declarar o fluxo funcional.

## Estado de validação
Ainda não há render de teste nesta branch. Nenhuma etapa de renderização foi declarada como concluída.
