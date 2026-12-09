import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { test, expect, vi } from 'vitest'
import { expectNoAxeViolations } from '../../tests/axe'
import { SuggestionForm } from './SuggestionForm'
test('порожні поля мають пов’язані помилки і доступну розмітку', async () => {
  const submit = vi.fn().mockResolvedValue(undefined)
  const { container } = render(<SuggestionForm onSubmit={submit} />)
  await userEvent
    .setup()
    .click(screen.getByRole('button', { name: 'Запропонувати' }))
  for (const [label, message] of [
    ['Назва', 'Вкажіть назву книжки'],
    ['Автор', 'Вкажіть автора'],
    ['Ваш email', 'Вкажіть email'],
  ]) {
    expect(screen.getByLabelText(label)).toBeInvalid()
    expect(screen.getByLabelText(label)).toHaveAccessibleDescription(message)
  }
  expect(submit).not.toHaveBeenCalled()
  await expectNoAxeViolations(container)
})
test('не надсилає без автора', async () => {
  const user = userEvent.setup(),
    submit = vi.fn().mockResolvedValue(undefined)
  render(<SuggestionForm onSubmit={submit} />)
  await user.type(screen.getByLabelText('Назва'), 'Космос')
  await user.type(screen.getByLabelText('Ваш email'), 'test@example.com')
  await user.click(screen.getByRole('button', { name: 'Запропонувати' }))
  expect(submit).not.toHaveBeenCalled()
  expect(screen.getByLabelText('Автор')).toBeInvalid()
})
test('надсилає три значення, дякує та очищає поля', async () => {
  const user = userEvent.setup(),
    submit = vi.fn().mockResolvedValue(undefined)
  render(<SuggestionForm onSubmit={submit} />)
  await user.type(screen.getByLabelText('Назва'), 'Космос')
  await user.type(screen.getByLabelText('Автор'), 'Карл Саган')
  await user.type(screen.getByLabelText('Ваш email'), 'test@example.com')
  await user.click(screen.getByRole('button', { name: 'Запропонувати' }))
  expect(submit).toHaveBeenCalledExactlyOnceWith({
    title: 'Космос',
    author: 'Карл Саган',
    email: 'test@example.com',
  })
  expect(await screen.findByRole('status')).toHaveTextContent('Дякуємо')
  expect(screen.getByLabelText('Назва')).toHaveValue('')
})
