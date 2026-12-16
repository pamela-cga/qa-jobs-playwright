# Automação de Testes E2E - QA Jobs

Suíte de testes automatizados End-to-End desenvolvida com **Playwright** e **JavaScript** para validar os fluxos críticos e regras de acesso da plataforma em produção [QA Jobs](https://qajobs.com.br/).

## 📸 Execução da Suíte (18/18 aprovados)

<img width="1747" height="892" alt="image" src="https://github.com/user-attachments/assets/29ffc47a-e8c5-45a3-b937-7944c2bb69af" />

<img width="1477" height="686" alt="image" src="https://github.com/user-attachments/assets/273a36f8-bf85-4bf6-b504-d094591b09b6" />


## 🧪 Cenários Automatizados

- **Cadastro (`tests/cadastro.spec.js`):** Validação de campos obrigatórios, regras de senha forte e bloqueio de envio com dados inválidos.
- **Autenticação (`tests/login.spec.js`):** Criação dinâmica de usuário (`Date.now()`), logout e reautenticação com credenciais válidas.
- **Kanban e Persistência (`tests/kanban.spec.js`):** Login com perfil assinante, tratamento de modal de onboarding, descarte de vaga e validação de persistência no banco de dados após recarregar a página (`F5`).
- **Segurança e Paywall (`tests/seguranca.spec.js`):** Bloqueio de acesso direto à rota protegida `/kanban` para usuários não autenticados e contas gratuitas.

## 💡 Desafios Técnicos Resolvidos

- **Estabilidade em ambiente real:** Ajuste estratégico de timeouts e execução sequencial para absorver variações de latência do servidor em produção sem gerar falsos negativos.
- **Sincronização de interface (DOM Overlay):** Tratamento dinâmico do modal de tutorial inicial no Kanban, garantindo o fechamento completo antes da interação com os cards.
- **Isolamento de dados de teste:** Geração de e-mails únicos com timestamp (`qa.login.` e `qa.free.`) para evitar conflitos de duplicidade no banco durante as execuções.
- **Compatibilidade Cross-Browser:** Validação automatizada da suíte completa nos motores **Chromium**, **Firefox** e **WebKit**.

## 🚀 Como Executar Localmente

1. Instale as dependências:
   ```bash
   npm install
