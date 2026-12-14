# Arquitetura atual

## Visão geral

\`\`\`mermaid
flowchart TD
  U[Pessoa usuária] --> W[Interface web]
  W --> D[Modo demonstração local]
  D --> B[Respostas simuladas no navegador]
  W -. futuro, desabilitado .-> A[API /api/chat]
  A --> G{Aprovações de produção?}
  G -->|Não| X[503: chat desabilitado]
  G -->|Sim| P[Adaptador de provedor]
  P --> M[API de modelo selecionada]
\`\`\`

## Fluxo da demonstração

1. A pessoa abre a página.
2. O navegador mantém o conteúdo em memória JavaScript.
3. As respostas são simuladas no navegador.
4. Nenhuma mensagem é enviada ao backend.
5. Apagar a conversa ou sair descarta o estado temporário.

## Futuro fluxo com provedor

O endpoint preparado recebe histórico limitado, valida papéis e tamanho, aplica rate limit efêmero e encaminha mensagens por um adaptador server-side. A primeira versão desse adaptador segue o formato de Chat Completions compatível com a API OpenAI. Outros provedores precisarão oferecer compatibilidade com esse formato ou receber um adaptador específico.

A integração permanece desligada. O provedor definitivo ainda não foi escolhido. A escolha deverá considerar qualidade em português brasileiro, privacidade, retenção, disponibilidade, termos de produção e custo.

## Decisões de segurança

- Nenhuma chave de provedor no navegador.
- Nenhum corpo de conversa em logs de aplicação.
- Limite de tamanho e número de mensagens.
- Rate limit em memória (proteção básica, não substitui rate limit distribuído em produção).
- CSP e cabeçalhos de segurança.
- Chat real bloqueado até as condições documentadas em RELEASE-GATE.
