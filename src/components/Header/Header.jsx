import './Header.css'

function Header() {
return (
    <header>
    <div className="container">
        <h2 className="logo">
        The Enchanted <span>Library</span>
        </h2>
        <nav>
        <a href="#home">Home</a>
        <a href="#books">Books</a>
        <a href="#about">About</a>
        </nav>
        <a href="#books" className="header-btn">
        Explore Books
        </a>
    </div>
    </header>
)
}

export default Header