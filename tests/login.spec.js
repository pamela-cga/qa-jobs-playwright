import { test, expect } from '@playwright/test';

test('deve criar uma conta, sair e fazer login com sucesso', async ({ page }) => {
  test.setTimeout(60000);

  const emailValido = `qa.login.${Date.now()}@gmail.com`;
  const senhaValida = 'Teste@123456';

  // 1. Cria uma conta nova válida
  await page.goto('https://qajobs.com.br/');
  await page.getByRole('link', { name: 'Criar conta' }).click();
  await page.getByRole('textbox', { name: 'Email' }).fill(emailValido);
  await page.getByRole('textbox', { name: 'Senha' }).fill(senhaValida);
  await page.getByRole('button', { name: 'Criar conta' }).click();

  // Checkpoint 1: confere se o cadastro concluiu e saiu da tela de signup
  await expect(page).toHaveURL(/kanban|assinar/, { timeout: 15000 });

  // 2. Sai da conta (Logout)
  await page.getByRole('button', { name: 'Sair' }).click();

  // 3. Vai para a tela de login e entra com a mesma conta criada acima
  await page.getByRole('link', { name: 'Já tenho conta' }).click();
  await page.getByRole('textbox', { name: 'E-mail de acesso' }).fill(emailValido);
  await page.getByRole('textbox', { name: 'Senha' }).fill(senhaValida);
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();

  // Checkpoint 2: confere se o login autenticou e redirecionou para o painel ou assinatura
  await expect(page).toHaveURL(/assinar|kanban/, { timeout: 15000 });
});