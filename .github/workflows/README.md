# Automação de Testes E2E — QA Jobs

Suíte de testes automatizados End-to-End desenvolvida com **Playwright** e **JavaScript** para validar os fluxos críticos da plataforma em produção [QA Jobs](https://qajobs.com.br/).

## 📸 Execução da Suíte

*(Adicione aqui o print dos testes rodando no Playwright)*

## 🧪 Cenários Automatizados

- **Cadastro (`tests/cadastro.spec.js`):** Validação de campos obrigatórios, regras de senha forte e bloqueio de envio com dados inválidos.
- **Autenticação (`tests/login.spec.js`):** Criação dinâmica de usuário (`Date.now()`), logout e reautenticação com credenciais válidas.
- **Kanban e Persistência (`tests/kanban.spec.js`):** Login com perfil assinante, tratamento de modal de onboarding, descarte de vaga e validação de persistência no banco de dados após recarregar a página (`F5`).

## 💡 Desafios Técnicos Resolvidos

- **Estabilidade em ambiente real:** Ajuste estratégico de timeouts (`15000ms`) para absorver variações de latência do servidor em produção sem gerar falsos negativos.
- **Sincronização de interface (DOM Overlay):** Tratamento dinâmico do modal de tutorial inicial no Kanban, garantindo o fechamento completo antes da interação com os cards.
- **Isolamento de dados de teste:** Geração de e-mails únicos com timestamp para evitar conflitos de duplicidade no banco durante as execuções.

## 🚀 Como Executar Localmente

1. Instale as dependências:
   ```bash
   npm install