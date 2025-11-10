import React from 'react'

const BookCard = ({ title, author, genre, isAvailable }) => {
  const availabilityStyle = {
    color: isAvailable ? 'green' : 'red',
    fontWeight: 'bold',
  };

  return (
    <div className="book-card" style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <h3>{title}</h3>
      <p><strong>Author:</strong> {author}</p>
      <p><strong>Genre:</strong> {genre}</p>
      <p style={availabilityStyle}>
        {isAvailable ? 'In Stock' : 'Checked Out'}
      </p>
    </div>
  );
};

export default BookCard