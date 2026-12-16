# Automação de Testes E2E - QA Jobs

Suíte de testes automatizados End-to-End desenvolvida com **Playwright** e **JavaScript** para validar os principais fluxos da plataforma [QA Jobs](https://qajobs.com.br/).

## Execução da Suíte (18/18 aprovados)

<img width="1747" height="892" alt="image" src="https://github.com/user-attachments/assets/29ffc47a-e8c5-45a3-b937-7944c2bb69af" />

<img width="1477" height="686" alt="image" src="https://github.com/user-attachments/assets/273a36f8-bf85-4bf6-b504-d094591b09b6" />

## Cenários Automatizados

- **Cadastro (`tests/cadastro.spec.js`):** Validação de campos obrigatórios, regras de senha forte e bloqueio de envio com dados inválidos.
- **Autenticação (`tests/login.spec.js`):** Criação de usuário dinâmico (`Date.now()`), logout e login com credenciais válidas.
- **Kanban e Persistência (`tests/kanban.spec.js`):** Acesso com perfil assinante, fechamento do modal inicial, descarte de vaga e validação da persistência no banco após recarregar a página (`F5`).
- **Segurança e Controle de Acesso (`tests/seguranca.spec.js`):** Bloqueio de acesso direto à rota `/kanban` para usuários não autenticados e contas gratuitas.

## Pontos Técnicos

- **Estabilidade em produção:** Ajuste de timeouts e execução sequencial para lidar com a latência real do servidor sem gerar falsos negativos.
- **Sincronização de interface:** Tratamento do modal de onboarding no Kanban antes da interação com os cards.
- **Isolamento de dados:** Geração de e-mails únicos com timestamp (`qa.login.` e `qa.free.`) para evitar conflitos de duplicidade durante as execuções.
- **Cross-browser:** Execução da suíte nos navegadores **Chromium**, **Firefox** e **WebKit**.

## Como Executar Localmente

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Execute os testes:
   ```bash
   npx playwright test
   ```
