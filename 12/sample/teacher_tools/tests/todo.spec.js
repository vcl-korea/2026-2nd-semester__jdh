const { test, expect } = require('@playwright/test');

const placeholder = '할 일을 입력하세요';
const emptyMessage = '아직 할 일이 없어요. 할 일을 적어 보세요.';
const errorMessage = '할 일을 적어 주세요';
const homework = '수학 숙제';

test.beforeEach(async ({ page }) => {
  await page.goto('/?reset=1');
});

test('TC-01 빈 목록으로 시작', async ({ page }) => {
  await expect(page.getByRole('heading', { name: '할 일 정리', exact: true })).toBeVisible();
  await expect(page.getByPlaceholder(placeholder)).toBeVisible();
  await expect(page.getByRole('button', { name: '추가', exact: true })).toBeVisible();
  await expect(page.getByText(emptyMessage, { exact: true })).toBeVisible();
});

test('TC-02 할 일 추가', async ({ page }) => {
  const input = page.getByPlaceholder(placeholder);
  const empty = page.getByText(emptyMessage, { exact: true });

  await expect(empty).toBeVisible();
  await input.fill(homework);
  await page.getByRole('button', { name: '추가', exact: true }).click();

  await expect(page.getByRole('listitem').first()).toHaveText(homework);
  await expect(input).toBeVisible();
  await expect(input).toHaveValue('');
  await expect(empty).toBeHidden();
});

test('TC-03 새로고침 후 목록 유지', async ({ page }) => {
  await page.getByPlaceholder(placeholder).fill(homework);
  await page.getByRole('button', { name: '추가', exact: true }).click();
  const item = page.getByRole('listitem').filter({ hasText: homework });
  await expect(item).toBeVisible();

  await page.reload();

  await expect(item).toBeVisible();
});

test('TC-04 빈 입력 제출', async ({ page }) => {
  const empty = page.getByText(emptyMessage, { exact: true });
  await expect(empty).toBeVisible();
  await expect(page.getByPlaceholder(placeholder)).toHaveValue('');

  await page.getByRole('button', { name: '추가', exact: true }).click();

  await expect(page.getByText(errorMessage, { exact: true })).toBeVisible();
  await expect(empty).toBeVisible();
  await expect(page.getByRole('listitem', { includeHidden: true })).toHaveCount(0);
});

test('TC-05 빈 입력 안내 후 다시 추가', async ({ page }) => {
  const add = page.getByRole('button', { name: '추가', exact: true });
  const input = page.getByPlaceholder(placeholder);
  const error = page.getByText(errorMessage, { exact: true });

  await add.click();
  await expect(error).toBeVisible();
  await expect(page.getByRole('listitem', { includeHidden: true })).toHaveCount(0);

  await input.fill(homework);
  await add.click();

  await expect(page.getByRole('listitem').first()).toHaveText(homework);
  await expect(input).toBeVisible();
  await expect(input).toHaveValue('');
  await expect(error).toBeHidden();
});
