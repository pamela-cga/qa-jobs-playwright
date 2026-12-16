import { test, expect } from '@playwright/test';

test('deve logar como assinante, descartar uma vaga e manter a alteração após F5', async ({ page }) => {
  test.setTimeout(60000);

  // 1. Acessa o site oficial e entra na conta assinante
  await page.goto('https://qajobs.com.br/');
  await page.getByRole('link', { name: 'Entrar' }).click();
  await page.getByRole('textbox', { name: 'E-mail de acesso' }).fill('qa.assinante@gmail.com');
  await page.getByRole('textbox', { name: 'Senha' }).fill('Teste@123456');
  await page.getByRole('button', { name: 'Entrar', exact: true }).click();

  // Garante que entrou no quadro Kanban
  await expect(page).toHaveURL(/kanban/, { timeout: 15000 });

  // 2. Espera as vagas terminarem de carregar na tela antes de checar o tutorial
  const botoesDescartar = page.getByRole('button', { name: 'Descartar', exact: true });
  await expect(botoesDescartar.first()).toBeVisible({ timeout: 15000 });

  // 3. Fecha o tutorial inicial se ele aparecer na frente da tela
  const modalTutorial = page.locator('div.fixed.inset-0');
  const tutorialApareceu = await modalTutorial
    .waitFor({ state: 'visible', timeout: 3000 })
    .then(() => true)
    .catch(() => false);

  if (tutorialApareceu) {
    for (let passo = 0; passo < 6; passo++) {
      if (!(await modalTutorial.isVisible())) break;

      const botaoAvancar = modalTutorial.getByRole('button', {
        name: /Próximo|Começar|Entendi|Concluir|Pular/i,
      });

      if (await botaoAvancar.first().isVisible()) {
        await botaoAvancar.first().click();
      } else if (await modalTutorial.locator('button').last().isVisible()) {
        await modalTutorial.locator('button').last().click();
      } else {
        await page.keyboard.press('Escape');
      }

      await page.waitForTimeout(500);
    }

    await expect(modalTutorial).toBeHidden({ timeout: 5000 });
  }

  // 4. Descarta a primeira vaga e confere se o total diminuiu
  const quantidadeAntes = await botoesDescartar.count();
  await botoesDescartar.first().click();
  await expect(botoesDescartar).toHaveCount(quantidadeAntes - 1, { timeout: 15000 });

  // 5. Dá F5 (recarrega a página) para provar que salvou no servidor
  await page.reload();

  // Checkpoint final: garante que após o F5 a vaga continua descartada
  await expect(botoesDescartar).toHaveCount(quantidadeAntes - 1, { timeout: 15000 });
});