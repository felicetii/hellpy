# Critérios para lançamento

## Pode ser publicado agora

O repositório pode ser publicado como código-fonte e demonstração técnica, desde que a descrição deixe claro que o chat é simulado e não é um serviço de apoio emocional ativo.

## Não está aprovado para lançamento assistencial

A demonstração não deve ser promovida como ferramenta disponível para desabafar ou obter apoio emocional real.

## Bloqueios antes de ativar conversas reais

- [ ] Selecionar o provedor e a modalidade de API adequada para produção.
- [ ] Revisar termos da API, retenção, treinamento, subprocessadores e transferência internacional.
- [ ] Definir controlador/operadores, bases legais e avisos LGPD.
- [ ] Revisão jurídica da LGPD, dados sensíveis e acesso de menores.
- [ ] Psicólogo(s) ou equipe especializada revisam persona, protocolo de crise e conteúdo.
- [ ] Red team e testes de cenários de risco com especialistas.
- [ ] Avaliação documentada de falsos positivos e falsos negativos.
- [ ] Política de retenção, exclusão e resposta a incidentes.
- [ ] Testes de carga, rate limiting, segurança e acessibilidade.
- [ ] Frontend conectado ao backend somente após aprovação.
- [ ] Avisos e canais de ajuda revisados imediatamente antes do lançamento.

## Proteções técnicas

A API real só é ativada quando todas as variáveis abaixo estão definidas no servidor:

- HELLPY_LIVE_CHAT_ENABLED=true
- HELLPY_PROVIDER_PRODUCTION_APPROVED=true
- HELLPY_DATA_PROCESSING_REVIEWED=true
- HELLPY_SAFETY_REVIEW_COMPLETED=true
- HELLPY_AI_BASE_URL, HELLPY_AI_API_KEY e HELLPY_AI_MODEL configurados.

Marcar uma variável como verdadeira não substitui a evidência de revisão; é uma barreira operacional para impedir ativação acidental.

## Compatibilidade atual

O adaptador preparado usa o formato de Chat Completions compatível com a API OpenAI. Outros provedores precisarão oferecer esse formato ou receber um adaptador específico antes de serem utilizados.
