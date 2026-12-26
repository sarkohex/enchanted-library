import './About.css'

function About() {
return (
<section className="about" id="about">
<div className="about-decoration">❦</div>
<div className="about-content">
<p className="about-label">A PLACE BEYOND IMAGINATION</p>
<h2>More Than a Library, <span>A World of Magic.</span></h2>
<p className="about-description">
The Enchanted Library is a place for dreamers, thinkers and curious souls.
A world where every book opens a new door, every page holds a secret,
and every story takes you somewhere extraordinary.
</p>
<p className="about-description">
From timeless classics to magical adventures, our collection celebrates
the beauty of stories and the power of imagination.
</p>
<a href="#books" className="about-btn">Explore Our Collection →</a>
</div>
<div className="about-quote">
<div className="quote-border">
<span className="quote-symbol">“</span>
<p>There is no friend as loyal as a book.</p>
<span className="quote-author">— Ernest Hemingway</span>
<span className="quote-decoration">✦ ✧ ✦</span>
</div>
</div>
</section>
)
}

export default About