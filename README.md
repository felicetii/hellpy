# Hellpy

<div align="center">
  <h3>Um espaço digital para conversar, acolher e organizar pensamentos.</h3>
  <p>Uma ideia iniciada em 2019, reconstruída como produto digital.</p>
  <p>
    <a href="https://hellpy.vercel.app"><strong>Acessar demonstração</strong></a>
    &nbsp;·&nbsp;
    <a href="https://github.com/felicetii/hellpy">Código-fonte</a>
    &nbsp;·&nbsp;
    <a href="https://axiomatex.com">Axiomatex</a>
  </p>
  <p><sub>Protótipo público em desenvolvimento · respostas demonstrativas, sem IA ativa</sub></p>
</div>

---

## Sobre o projeto

O **Hellpy** é um projeto experimental que explora uma experiência de conversa digital baseada em três pilares: acolhimento, companhia e reflexão.

A ideia surgiu em 2019, durante a passagem de seu criador pelo SENAI, com o nome **Auto Ajuda**. Na época, foi apresentada como um protótipo de conversa operado manualmente durante uma demonstração no Mundo SENAI. Mais tarde, o projeto passou a se chamar Hellpy.

Em 2026, a proposta foi retomada com uma nova interface e uma arquitetura preparada para receber inteligência artificial. O objetivo é desenvolver uma experiência que ajude as pessoas a expressar o que estão sentindo e organizar pensamentos, sem substituir relações humanas ou acompanhamento profissional.

## Demonstração atual

A versão publicada apresenta a direção visual e os principais fluxos da experiência. **As respostas da conversa são simuladas localmente no navegador**; nenhum modelo de IA está conectado nesta versão.

### O que já está disponível

- Interface responsiva em português brasileiro.
- Tela inicial com sugestões opcionais para começar uma conversa.
- Fluxo demonstrativo de mensagens, incluindo estado de digitação e interrupção.
- Central de ajuda com canais públicos de atendimento.
- Página de privacidade e explicação dos limites do protótipo.
- Tema claro e escuro.
- Conversa temporária mantida em memória durante a sessão da página.

### O que ainda não está implementado

- Integração com um modelo de inteligência artificial.
- Cadastro, login e autenticação.
- Histórico persistente de conversas.
- Memória contextual vinculada a uma conta.
- Protocolo de segurança conversacional validado para uso assistencial.

## Princípios do produto

| Princípio | Direção |
| --- | --- |
| **Acolhimento** | Conversas respeitosas, naturais e sem julgamentos. |
| **Personalidade adaptativa** | Equilibrar escuta, companhia e reflexão conforme o contexto. |
| **Acesso** | A experiência deve ser simples e sem cadastro obrigatório para começar. |
| **Privacidade** | Minimizar dados e deixar claro quando informações são processadas por terceiros. |
| **Responsabilidade** | Não diagnosticar, prescrever ou se apresentar como substituto de profissionais. |

## Arquitetura

O projeto separa a interface da camada de servidor para permitir a evolução do motor conversacional sem acoplar o frontend a um provedor específico.

```text
hellpy/
├── api/                 # Endpoints serverless
├── client.js            # Lógica da interface no navegador
├── docs/                # Arquitetura, privacidade e critérios de lançamento
├── index.html           # Estrutura da aplicação
├── lib/                 # Configuração e camada de integração com IA
├── scripts/             # Servidor para desenvolvimento local
├── styles.css           # Identidade visual e responsividade
└── tests/               # Testes automatizados
```

**Tecnologias utilizadas nesta etapa:** HTML, CSS, JavaScript, Node.js, funções serverless da Vercel e GitHub Actions.

A futura integração de IA será feita no servidor. A camada preparada atualmente segue o formato de Chat Completions compatível com a API OpenAI; provedores com outro protocolo precisarão de um adaptador próprio. O provedor definitivo ainda não foi escolhido.

## Executar localmente

### Requisitos

- Node.js 22 ou superior.
- Git.

### Instalação

```bash
git clone https://github.com/felicetii/hellpy.git
cd hellpy
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

Para iniciar sem modo de observação:

```bash
npm start
```

## Testes e verificações

Execute os testes automatizados:

```bash
npm test
```

Verifique a sintaxe dos arquivos:

```bash
npm run check
```

## Privacidade e segurança

Na demonstração atual, as mensagens são mantidas apenas no estado temporário da página. A aplicação não as envia ao servidor nem a um provedor de IA, e não grava histórico em banco de dados ou armazenamento persistente do navegador. Ao apagar a conversa, recarregar ou sair da página, o conteúdo temporário é descartado.

Isso não equivale a uma promessa de anonimato absoluto: a hospedagem pode processar metadados técnicos de conexão, e recursos externos carregados pelo navegador podem ter suas próprias políticas.

Antes de habilitar conversas reais, será necessário selecionar um provedor e revisar seus termos, retenção, subprocessadores e transferência de dados. Também serão necessárias avaliações de segurança, privacidade e conformidade com a LGPD, além de revisão especializada dos fluxos de risco.

**O Hellpy não é um serviço de saúde, não realiza diagnóstico e não substitui psicólogos, médicos, serviços de emergência ou redes de apoio.** A demonstração não deve ser utilizada como atendimento emocional real.

## Documentação

- [Resumo do produto](docs/PROJECT-BRIEF.md)
- [Arquitetura atual](docs/ARCHITECTURE.md)
- [Estratégia de seleção do provedor de IA](docs/AI-PROVIDER-STRATEGY.md)
- [Privacidade da demonstração](docs/PRIVACY-DEMO.md)
- [Critérios para lançamento](docs/RELEASE-GATE.md)
- [Orientações de segurança](SECURITY.md)

## Origem e evolução

- **2019 — Auto Ajuda:** ideia concebida no contexto do SENAI e apresentada como demonstração no Mundo SENAI.
- **Hellpy:** evolução do nome e da proposta original.
- **2026 — Retomada:** reconstrução da experiência e da base técnica como projeto da Axiomatex.

## Licença

Este repositório ainda não possui um arquivo de licença. Até que uma licença seja definida e publicada, não se deve presumir autorização para reutilizar, modificar ou redistribuir o código.

<div align="center">
  <sub>Desenvolvido como projeto da <a href="https://axiomatex.com">Axiomatex</a>.</sub>
</div>
