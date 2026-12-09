import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { test, expect } from 'vitest'
import { http, HttpResponse } from 'msw'
import { server } from '../tests/server'
import { expectNoAxeViolations } from '../tests/axe'
import { App } from './App'
test('завантажує 12 книжок і має доступну розмітку', async () => {
  const { container } = render(<App />)
  expect(screen.getByText('Завантажуємо книжки…')).toBeInTheDocument()
  expect(await screen.findAllByRole('article')).toHaveLength(12)
  await expectNoAxeViolations(container)
})
test('пошук фільтрує каталог і показує порожній результат', async () => {
  const user = userEvent.setup()
  render(<App />)
  await screen.findAllByRole('article')
  await user.type(screen.getByRole('searchbox'), 'Космос')
  expect(screen.getAllByRole('article')).toHaveLength(1)
  expect(screen.getByRole('article', { name: 'Космос' })).toBeInTheDocument()
  await user.type(screen.getByRole('searchbox'), 'zzzz')
  expect(screen.queryAllByRole('article')).toHaveLength(0)
  expect(screen.getByText('Нічого не знайдено')).toBeInTheDocument()
})
test('жанр і повернення до всіх книжок', async () => {
  const user = userEvent.setup()
  render(<App />)
  await screen.findAllByRole('article')
  await user.selectOptions(screen.getByLabelText('Жанр'), 'science')
  expect(screen.getAllByRole('article')).toHaveLength(3)
  for (const card of screen.getAllByRole('article'))
    expect(within(card).getByText('Наука')).toBeInTheDocument()
  await user.selectOptions(screen.getByLabelText('Жанр'), 'all')
  expect(screen.getAllByRole('article')).toHaveLength(12)
})
test('обране зберігає стан картки та лічильник після фільтрації', async () => {
  const user = userEvent.setup()
  render(<App />)
  const card = await screen.findByRole('article', { name: 'Космос' })
  await user.click(within(card).getByRole('button', { name: 'В обране' }))
  expect(screen.getByText('Обране: 1')).toBeInTheDocument()
  expect(
    within(card).getByRole('button', { pressed: true }),
  ).toBeInTheDocument()
  await user.type(screen.getByRole('searchbox'), 'Космос')
  await user.click(
    within(screen.getByRole('article', { name: 'Космос' })).getByRole('button'),
  )
  expect(screen.getByText('Обране: 0')).toBeInTheDocument()
})
test('повторює запит після помилки сервера', async () => {
  server.use(
    http.get('/api/books', () => new HttpResponse(null, { status: 500 }), {
      once: true,
    }),
  )
  const user = userEvent.setup()
  render(<App />)
  expect(await screen.findByRole('alert')).toHaveTextContent('500')
  await user.click(screen.getByRole('button', { name: 'Спробувати ще' }))
  expect(await screen.findAllByRole('article')).toHaveLength(12)
  expect(screen.queryByRole('alert')).not.toBeInTheDocument()
})
