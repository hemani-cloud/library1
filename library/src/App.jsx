import React from 'react'
import BookList from './components/BookList';

const App = () => {
  const books = [
    { title: 'Atomic Habits', author: 'James Clear', genre: 'Self-help', isAvailable: true },
    { title: '1984', author: 'George Orwell', genre: 'Dystopian', isAvailable: false },
    { title: 'Clean Code', author: 'Robert C. Martin', genre: 'Programming', isAvailable: true },
  ];

  return (
    <div>
      <h1>My Library</h1>
      <BookList books={books}/>
    </div>
  )
}

export default App