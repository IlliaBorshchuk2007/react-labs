import { test, expect } from 'vitest'
import { filterBooks } from './filterBooks'
import type { Book } from './types'
const books: Book[] = [
  {
    id: 'a',
    title: 'Космос',
    author: 'Карл Саган',
    year: 1980,
    genre: 'science',
  },
  {
    id: 'b',
    title: 'Місто',
    author: 'Підмогильний',
    year: 1928,
    genre: 'novel',
  },
  {
    id: 'c',
    title: 'Історія космосу',
    author: 'Автор',
    year: 2000,
    genre: 'history',
  },
]
test('пошук за частиною назви', () =>
  expect(filterBooks(books, 'косм', 'all')).toEqual([books[0], books[2]]))
test('пошук за автором', () =>
  expect(filterBooks(books, 'саган', 'all')).toEqual([books[0]]))
test('регістр і пробіли', () =>
  expect(filterBooks(books, '  КОСМОС  ', 'all')).toEqual([books[0], books[2]]))
test('жанр', () => expect(filterBooks(books, '', 'novel')).toEqual([books[1]]))
test('жанр разом із пошуком', () =>
  expect(filterBooks(books, 'космос', 'science')).toEqual([books[0]]))
test('порожній пошук', () =>
  expect(filterBooks(books, '', 'all')).toEqual(books))

test('жанр не скасовує умову пошуку', () =>
  expect(filterBooks(books, 'місто', 'science')).toEqual([]))
