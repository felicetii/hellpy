# Estratégia de seleção do provedor de IA

## Status

O provedor definitivo do Hellpy ainda não foi selecionado. A demonstração pública usa respostas simuladas no navegador e não envia mensagens a modelos externos.

## Critérios de seleção

A escolha deverá considerar:
- qualidade conversacional em português brasileiro;
- consistência de contexto e personalidade;
- política de retenção e uso de dados;
- localização, subprocessadores e transferência internacional;
- termos de uso comercial e produção;
- disponibilidade, latência e limites;
- custo previsível em diferentes volumes;
- suporte a streaming e controles de segurança.

## Arquitetura de integração

O backend prepara um adaptador server-side para APIs compatíveis com o formato OpenAI Chat Completions. Um provedor sem compatibilidade direta precisará de um adaptador específico.

A chave e o endereço da API permanecem exclusivamente no servidor. O frontend não acessa provedores diretamente.

## Variáveis reservadas

- HELLPY_AI_BASE_URL
- HELLPY_AI_API_KEY
- HELLPY_AI_MODEL

A integração real permanece bloqueada até a seleção do provedor, revisão contratual e de privacidade, validação de segurança e revisão especializada.
