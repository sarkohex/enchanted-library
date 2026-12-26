import './Books.css'

const books = [
{
id: 1,
title: 'The Hobbit',
author: 'J.R.R. Tolkien',
category: 'Fantasy',
cover: 'https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg'
},
{
id: 2,
title: 'The Name of the Wind',
author: 'Patrick Rothfuss',
category: 'Fantasy',
cover: 'https://covers.openlibrary.org/b/isbn/9780756404741-L.jpg'
},
{
id: 3,
title: 'The Brothers Karamazov',
author: 'Fyodor Dostoevsky',
category: 'Philosophy',
cover: 'https://covers.openlibrary.org/b/isbn/9780374528379-L.jpg'
},
{
id: 4,
title: 'Crime and Punishment',
author: 'Fyodor Dostoevsky',
category: 'Classic',
cover: 'https://covers.openlibrary.org/b/isbn/9780486415871-L.jpg'
},
{
id: 5,
title: 'The Stranger',
author: 'Albert Camus',
category: 'Philosophy',
cover: 'https://covers.openlibrary.org/b/isbn/9780679720201-L.jpg'
},
{
id: 6,
title: '1984',
author: 'George Orwell',
category: 'Dystopian',
cover: 'https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg'
}
]

function Books() {
return (
<section className="books" id="books">
<div className="books-heading">
<p className="books-label">THE LIBRARY COLLECTION</p>
<h2>Discover Our <span>Books</span></h2>
<p className="books-description">Explore timeless stories, mysterious worlds and unforgettable adventures.</p>
</div>
<div className="books-container">
{books.map((book) => (
<div className="book-card" key={book.id}>
<div className="book-image">
<img src={book.cover} alt={book.title} />
<span className="book-category">{book.category}</span>
</div>
<div className="book-info">
<h3>{book.title}</h3>
<p>{book.author}</p>
</div>
</div>
))}
</div>
</section>
)
}

export default Books