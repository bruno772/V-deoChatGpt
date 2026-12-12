---
name: shorts-animados-genericos
description: Produção de Shorts animados originais em português brasileiro, com personagens 2D expressivos dentro de cenários 3D coloridos, câmera cinematográfica e som. Reutiliza a linguagem visual e o pipeline da base, mas cria histórias, personagens e cenas diferentes a cada vídeo.
---

# Skill — Shorts animados genéricos

## Objetivo
Criar vídeos curtos animados sobre temas variados: ciência, história, curiosidades, acontecimentos, natureza e outros assuntos definidos para cada vídeo. A história da ponte de Broughton é apenas um exemplo técnico da base importada; nunca é o tema padrão nem deve ser copiada.

## Padrões de entrega
- Idioma: português brasileiro natural.
- Formato: vertical 9:16.
- Resolução padrão: 1080 × 1920.
- Taxa: 30 fps.
- Duração: alvo de aproximadamente 60 segundos; ajustar ao roteiro e à clareza, sem preencher tempo artificialmente.
- Tela sem legendas, títulos ou rótulos por padrão.
- Áudio: narração em português brasileiro, efeitos sonoros e música original/adequada ao tema. Não presumir que o áudio está pronto; produzir e sincronizar os arquivos de cada vídeo.
- Não publicar nem declarar um vídeo concluído antes de existir um arquivo final renderizado e verificado.

## Direção visual
Manter a linguagem visual central da base:
- Personagens 2D desenhados, coloridos e expressivos, integrados como cartões/billboards ao mundo 3D.
- Cenários 3D coloridos, com materiais de aparência pintada, contornos escuros, luz cinematográfica e profundidade.
- Composição vertical pensada para celular: sujeito principal legível, silhuetas claras e fundos que contextualizam sem competir.
- Animação contínua e intencional: gestos, expressões, caminhada, reações, objetos e movimentos de câmera.
- Câmeras com cortes motivados, aproximações suaves e enquadramentos variados; evitar tomadas longas e imóveis.
- Evitar aparência genérica, excesso de detalhes, cores lavadas, personagens rígidos e movimentos sem propósito.

## Regras editoriais
1. Definir o tema e o ponto central da história antes de desenhar as cenas.
2. Para temas factuais, verificar as afirmações importantes e registrar fontes em um arquivo de pesquisa do vídeo.
3. Escrever um roteiro oral, conciso e natural em português brasileiro. O gancho deve despertar curiosidade sem inventar fatos.
4. Organizar o roteiro em cenas com objetivo visual claro. Cada cena precisa acrescentar informação, emoção ou progressão.
5. Criar personagens e cenários adequados ao assunto. Não reutilizar automaticamente os soldados, a ponte, a cidade ou os objetos do exemplo.
6. Planejar a narração, os efeitos e a música em conjunto com a duração das cenas.
7. Sincronizar ações e cortes com as palavras/pausas importantes da narração.
8. Fazer revisão visual em quadros extraídos do render e corrigir erros de enquadramento, leitura, continuidade e movimento.
9. Fazer QA do vídeo final, incluindo duração, resolução, áudio, quadros pretos/brancos e travamentos.

## Organização por vídeo
Cada produção deve ter sua própria pasta, com pelo menos:
- `SCRIPT.md`: roteiro e fontes quando aplicável.
- `story.ts` (ou dados equivalentes): cenas, tempos, ações e câmeras daquele vídeo.
- `cast.ts`: personagens específicos.
- `audio/`: narração, efeitos, música e notas de mixagem.
- `out/`: renders de revisão e arquivo final.

Os nomes acima descrevem a organização desejada; só considerar um arquivo existente depois de criá-lo.

## Arquitetura
- Os módulos de renderização, iluminação, materiais, contornos e pós-processamento devem ser compartilhados quando realmente forem genéricos.
- Roteiro, elenco, cenário, objetos, ações e câmeras pertencem a cada vídeo.
- Não copiar o arquivo `story.ts` da ponte e apenas trocar o texto: sua física, suas quinze tomadas e seus tempos são específicos daquela narrativa.
- Não adicionar dependências sem necessidade. Fixar versões compatíveis e validar a instalação antes de expandir o projeto.
- Não afirmar que um recurso funciona sem executar uma verificação reproduzível.

## Fluxo de produção
1. Receber o tema e confirmar restrições essenciais.
2. Pesquisar e validar fatos, quando aplicável.
3. Escrever roteiro e plano de cenas.
4. Definir personagens, cenários, ações e enquadramentos.
5. Gerar/editar narração e planejar efeitos/música.
6. Implementar a cena e sincronizar áudio.
7. Renderizar primeiro uma amostra curta.
8. Revisar os quadros e corrigir problemas.
9. Renderizar o vídeo completo e executar QA.
10. Entregar o arquivo final e registrar o que foi testado.

## Limites e transparência
A base importada ainda não é, por si só, um projeto Remotion executável: falta configuração de pacote, entry point e estrutura de composição. Construir e testar essa estrutura é uma etapa obrigatória. Não presumir acesso a um computador local; o fluxo deve ser compatível com o uso em Codespaces pelo navegador do celular, respeitando limites de memória, armazenamento e renderização.
