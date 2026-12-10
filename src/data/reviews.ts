import type { Review } from '../types'

export const reviews: Review[] = [
  {
    id: 'r1',
    bookId: 'joy-of-minimalism',
    author: 'John Smith',
    text: 'The accordion component delivers large amounts of content in a small space through progressive disclosure. The user gets key details about the underlying content and can choose to expand that content within the constraints of the accordion.',
    rating: 5,
  },
  {
    id: 'r2',
    bookId: 'art-of-focus',
    author: 'Priya Nair',
    text: 'Clear, short chapters and exercises I actually used.',
    rating: 4,
  },
  {
    id: 'r3',
    bookId: 'midnight-hour',
    author: 'Karan Mehta',
    text: 'Could not put it down. The ending is superb.',
    rating: 5,
  },
  {
    id: 'r4',
    bookId: 'beneath-the-stars',
    author: 'Sofia Dias',
    text: 'A beautiful, warm love story.',
    rating: 5,
  },
  {
    id: 'r5',
    bookId: 'path-to-success',
    author: 'Amit Verma',
    text: 'Solid advice, though a bit repetitive.',
    rating: 4,
  },
]
