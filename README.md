# V-deoChatGpt — Shorts animados

Projeto para produzir Shorts verticais com histórias originais sobre temas variados, mantendo uma identidade visual consistente: personagens 2D expressivos em cenários 3D coloridos, contornos desenhados, iluminação cinematográfica, profundidade e câmera fluida.

**Idioma padrão:** português brasileiro · **Formato:** 9:16 · **Resolução-alvo:** 1080 × 1920 · **FPS:** 30 · **Duração-alvo:** aproximadamente 60 segundos.

## Estado atual

O projeto está em adaptação. A base visual e técnica foi importada, e esta branch contém o primeiro esqueleto de um projeto Remotion.

- [`SKILL.pt-BR.md`](SKILL.pt-BR.md): instruções atuais para criar vídeos de temas variados em português.
- [`PROJECT_STATUS.md`](PROJECT_STATUS.md): diagnóstico, decisões e etapas de validação.
- [`src/`](src/): entrada e registro inicial do Remotion.
- [`templates/bridge/`](templates/bridge/): referência técnica visual original, ainda ligada à história da ponte.
- [`templates/audio/`](templates/audio/): ferramentas de áudio importadas.
- [`references/`](references/): estudos de estilo e relatórios técnicos.

## Importante: ainda não está pronto para renderizar

A composição `BridgeReference` é somente uma referência para validar a instalação e o render. Ela não é o gerador genérico. A base original não trazia `package.json`, entry point nem configuração Remotion; esses arquivos iniciais foram criados nesta branch, mas ainda precisam ser instalados e testados no Codespaces.

O template da ponte tem 2.025 frames (67,5 segundos) e câmeras, cenário e ações específicos daquela narrativa. Não basta trocar o texto da narração para produzir outra história. A próxima etapa é separar o motor visual dos dados de cada vídeo.

## Como iniciar (depois de validar a instalação)

No terminal do Codespaces, na branch `setup/generic-ptbr-pipeline`:

```bash
npm install
npm run studio
```

Para renderizar a composição de referência, depois que a instalação e a prévia forem confirmadas:

```bash
npm run render:reference
```

O render pode exigir ajustes de WebGL/Chromium e consumir memória e armazenamento consideráveis. Não rode o render completo sem confirmar primeiro que a prévia abre e que um teste curto funciona.

## Regras de produção

- Criar roteiro, personagens, cenários e cenas originais para cada tema.
- Não reutilizar automaticamente a ponte, os soldados ou a história do exemplo.
- Não colocar legendas ou texto na tela por padrão.
- Planejar narração, música e efeitos por vídeo; não presumir que já existem arquivos de áudio.
- Verificar fatos e guardar fontes quando o tema for factual.
- Só declarar um vídeo concluído depois de renderizar e verificar o arquivo final.

## Créditos e licença

Esta adaptação preserva os créditos e a licença MIT da base recebida de [Matheus Celtic](https://github.com/celticmatheus/claude-animated-shorts), que por sua vez credita [claude-animated-shorts, de Mr omi](https://github.com/mromidev/claude-animated-shorts). Consulte o arquivo [LICENSE](LICENSE) e mantenha os avisos de copyright ao redistribuir partes substanciais do código.
