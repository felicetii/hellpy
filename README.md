# Hellpy

**Um espaço para conversar, ser ouvido e organizar pensamentos.**

- **Demonstração pública:** https://hellpy.vercel.app
- **Código-fonte:** https://github.com/felicetii/hellpy

Hellpy é a reconstrução de uma ideia iniciada em 2019, durante a passagem de seu criador pelo SENAI. O projeto começou como **Auto Ajuda**, evoluiu para **Hellpy** e agora está sendo reconstruído com tecnologias modernas.

> **Status: protótipo público.** A interface está funcional, mas a conversa usa respostas simuladas no navegador. O produto não oferece atendimento emocional real e não deve ser usado em situações de emergência.

## O que esta versão faz

- Interface responsiva em português brasileiro.
- Conversa demonstrativa com respostas pré-programadas, executada localmente no navegador.
- Não envia as mensagens digitadas na demonstração para um servidor ou provedor de IA.
- Não persiste conversas em localStorage, IndexedDB, cookies ou banco de dados.
- Descarta a conversa ao apagar, fechar ou sair da página.
- Central de ajuda com canais públicos brasileiros.
- Tema claro/escuro e preferências de movimento reduzido.

## Rodar localmente

Requisitos: Node.js 22 ou superior.

\`\`\`powershell
npm install
npm start
\`\`\`

Abra http://localhost:3000.

O projeto não possui dependências de runtime externas.

## Testes

\`\`\`powershell
npm test
npm run check
\`\`\`

## Estrutura

- \`index.html\`, \`styles.css\`, \`client.js\`: interface estática.
- \`scripts/dev-server.js\`: servidor local sem dependências externas.
- \`api/\`: funções compatíveis com Vercel.
- \`lib/\`: validação, configuração e adaptador de provedor no servidor.
- \`tests/\`: testes automatizados.
- \`docs/\`: arquitetura, privacidade e critérios de publicação.

## Integração com IA

O provedor definitivo ainda não foi escolhido. A decisão será baseada em qualidade conversacional em português brasileiro, privacidade, retenção, disponibilidade, condições de uso em produção e custo operacional.

A arquitetura prepara uma camada server-side para APIs compatíveis com o formato OpenAI Chat Completions; provedores com outros formatos precisarão de um adaptador próprio. Nenhum provedor está conectado à demonstração pública e a conversa real permanece desabilitada.

A integração só será ativada após a revisão dos termos comerciais e de tratamento de dados, avaliação de segurança e validação jurídica e profissional. As variáveis reservadas estão documentadas em .env.example. Nunca coloque chaves no frontend ou em commits.

## Segurança e limites

Hellpy não é psicólogo virtual, não diagnostica, não prescreve e não substitui profissionais de saúde. A demonstração não faz avaliação clínica e não possui protocolo de crise validado para uso público.

Em situações de emergência no Brasil, procure atendimento humano imediato. A central de ajuda apresenta CVV 188, SAMU 192 e outros serviços. Confirme os canais locais e sua disponibilidade antes de qualquer lançamento assistencial.

## Antes de ativar conversas reais

Consulte docs/RELEASE-GATE.md. O modo de IA real exige aprovações explícitas no servidor e credenciais do provedor; mesmo assim, o código técnico não substitui auditoria, validação clínica, jurídica ou de proteção de dados.

## História

- **2019:** protótipo Auto Ajuda desenvolvido no contexto do SENAI e apresentado no Mundo SENAI.
- **Depois:** o projeto passou a se chamar Hellpy.
- **2026:** reconstrução da ideia como produto digital, preservando sua identidade amarela e a motivação original.

## Licença

A licença de distribuição ainda precisa ser definida pelo mantenedor. Até que uma licença seja adicionada, não se deve presumir permissão para reutilizar, modificar ou distribuir o código.
