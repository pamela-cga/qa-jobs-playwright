import { test, expect } from '@playwright/test';

test('não deve permitir cadastro com campos vazios', async ({ page }) => {
  await page.goto('https://qajobs.com.br/');
  await page.getByRole('link', { name: 'Criar conta' }).click();

  // Tenta enviar o formulário sem preencher e-mail e senha
  await page.getByRole('button', { name: 'Criar conta' }).click();

  // Garante que o sistema bloqueou e manteve o usuário na tela de cadastro
  await expect(page).toHaveURL(/signup/, { timeout: 10000 });
});

test('não deve permitir cadastro com senha fraca', async ({ page }) => {
  await page.goto('https://qajobs.com.br/');
  await page.getByRole('link', { name: 'Criar conta' }).click();

  // Preenche e-mail válido, mas senha fora da regra de segurança
  await page.getByRole('textbox', { name: 'Email' }).fill(`qa.invalido.${Date.now()}@gmail.com`);
  await page.getByRole('textbox', { name: 'Senha' }).fill('123456');
  await page.getByRole('button', { name: 'Criar conta' }).click();

  // Garante que o cadastro foi bloqueado e não avançou para assinatura ou Kanban
  await expect(page).toHaveURL(/signup/, { timeout: 10000 });
});