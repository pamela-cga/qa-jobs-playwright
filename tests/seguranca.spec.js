import { test, expect } from '@playwright/test';

test.describe('Segurança e Controle de Acesso (Paywall)', () => {
  test.setTimeout(30000);

  test('não deve permitir acesso ao Kanban sem estar autenticado', async ({ page }) => {
    await page.goto('https://qajobs.com.br/kanban');

    // Garante que o site bloqueou o acesso e redirecionou para a tela de login
    await expect(page).toHaveURL(/.*\/login/);
  });

  test('não deve permitir acesso ao Kanban para usuário com plano gratuito', async ({ page }) => {
    const emailGratuito = `qa.free.${Date.now()}@gmail.com`;
    const senhaValida = 'Teste@123456';

    // 1. Cria uma conta gratuita pelo fluxo real do site
    await page.goto('https://qajobs.com.br/');
    await page.getByRole('link', { name: 'Criar conta' }).click();
    await page.getByRole('textbox', { name: 'Email' }).fill(emailGratuito);
    await page.getByRole('textbox', { name: 'Senha' }).fill(senhaValida);
    await page.getByRole('button', { name: 'Criar conta' }).click();

    // Aguarda a criação da conta concluir
    await expect(page).toHaveURL(/kanban|assinar/, { timeout: 15000 });

    // 2. Tenta forçar o acesso direto à rota paga /kanban
    await page.goto('https://qajobs.com.br/kanban');
    await page.waitForTimeout(2000);

    // 3. Valida o bloqueio olhando apenas o caminho principal da URL
    const caminhoAtual = new URL(page.url()).pathname;
    const bloqueadoPorRota = caminhoAtual !== '/kanban';
    const avisoAssinatura = await page
      .getByText(/assinatura|plano|pro|premium|upgrade/i)
      .first()
      .isVisible()
      .catch(() => false);

    expect(bloqueadoPorRota || avisoAssinatura).toBeTruthy();
  });
});