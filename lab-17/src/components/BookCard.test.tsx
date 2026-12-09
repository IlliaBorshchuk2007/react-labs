import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { test, expect, vi } from 'vitest'
import { BookCard } from './BookCard'
import type { Book } from '../types'
const book: Book = {
  id: 'cosmos',
  title: 'Космос',
  author: 'Карл Саган',
  year: 1980,
  genre: 'science',
}
test('показує заголовок, автора, рік і стан обраного', () => {
  const props = { book, isFavorite: false, onToggleFavorite: vi.fn() }
  const { rerender } = render(<BookCard {...props} />)
  expect(screen.getByRole('heading', { name: 'Космос' })).toBeInTheDocument()
  expect(screen.getByText('Карл Саган, 1980')).toBeInTheDocument()
  expect(
    screen.getByRole('button', { name: 'В обране', pressed: false }),
  ).toBeInTheDocument()
  rerender(<BookCard {...props} isFavorite />)
  expect(
    screen.getByRole('button', { name: 'В обране', pressed: true }),
  ).toBeInTheDocument()
})
test('клік передає id книжки', async () => {
  const toggle = vi.fn()
  render(<BookCard book={book} isFavorite={false} onToggleFavorite={toggle} />)
  await userEvent
    .setup()
    .click(screen.getByRole('button', { name: 'В обране' }))
  expect(toggle).toHaveBeenCalledExactlyOnceWith('cosmos')
})
