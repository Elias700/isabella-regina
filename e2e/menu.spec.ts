import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  // pula a intro para testar direto
  await page.addInitScript(() => sessionStorage.setItem('ir-intro', '1'));
  await page.goto('/');
});

test('menu mobile abre, mostra os links e fecha', async ({ page }) => {
  const isMobile = (page.viewportSize()?.width ?? 0) < 992;
  const toggle = page.locator('#menu-toggle');
  const panel = page.locator('#menu-panel');

  if (!isMobile) {
    // desktop: navegação visível, botão de menu oculto
    await expect(toggle).toBeHidden();
    await expect(page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Serviços' })).toBeVisible();
    return;
  }

  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(panel).toBeHidden();

  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(toggle).toHaveText(/Fechar/);
  await expect(toggle).toBeVisible();
  for (const name of ['Serviços', 'Pacotes', 'Trabalhos', 'O espaço', 'Contato']) {
    await expect(panel.getByRole('link', { name: new RegExp(name) })).toBeVisible();
  }

  // Esc fecha e devolve o foco ao botão
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(panel).toBeHidden();
  await expect(toggle).toBeFocused();

  // clique num link fecha e rola até a seção
  await toggle.click();
  await panel.getByRole('link', { name: /Pacotes/ }).click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#pacotes')).toBeInViewport({ timeout: 5000 });
});

test('botões de WhatsApp usam o número e mensagens corretos', async ({ page }) => {
  const links = page.locator('a[href^="https://wa.me/"]');
  const count = await links.count();
  expect(count).toBeGreaterThan(15);
  for (let i = 0; i < count; i++) {
    const href = (await links.nth(i).getAttribute('href'))!;
    expect(href.startsWith('https://wa.me/5543999155018?text=')).toBe(true);
    const text = decodeURIComponent(href.split('text=')[1]);
    expect(text).toMatch(/^Oi, Isabella! V(im|i) /);
    expect(text).not.toMatch(/\{servico\}|\{pacote\}/);
  }
});
