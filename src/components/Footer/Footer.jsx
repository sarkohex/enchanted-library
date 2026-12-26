import './Footer.css'

function Footer() {
return (
<footer className="footer">
<div className="footer-container">
<div className="footer-brand">
<h2>The Enchanted <span>Library</span></h2>
<p>Where Every Book Holds a Little Magic.</p>
<div className="footer-decoration">✦ ❧ ✦</div>
</div>
<div className="footer-links">
<h3>Explore</h3>
<a href="#home">Home</a>
<a href="#books">Books</a>
<a href="#categories">Categories</a>
<a href="#about">About</a>
<a href="#contact">Contact</a>
</div>
<div className="footer-message">
<span>✧ A WORLD OF STORIES ✧</span>
<p>May your next chapter be your favorite one.</p>
</div>
</div>
<div className="footer-bottom">
<p>© 2026 The Enchanted Library. All Rights Reserved.</p>
<p>Made with <span>♥</span> for book lovers.</p>
</div>
</footer>
)
}

export default Footer