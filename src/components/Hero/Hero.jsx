import './Hero.css'

function Hero() {
return (
    <section className="hero" id="home">
    <div className="hero-decoration decoration-one">✦</div>
    <div className="hero-decoration decoration-two">✧</div>
    <div className="hero-decoration decoration-three">❄</div>
    <div className="hero-decoration decoration-four">❄</div>
    <div className="hero-content">
    <p className="hero-label">
        ✦ THE MAGIC OF STORIES ✦
    </p>
    <h1>
        Beyond the Pages,
        <span>A World Awaits.</span>
    </h1>
    <p className="hero-description">
        Enter a world of forgotten legends, ancient
        mysteries and magical adventures. Every book
        holds a story waiting to be discovered.
    </p>
    <a href="#books" className="hero-btn">
        Discover the Library
        <span> → </span>
    </a>
    <div className="hero-note">
        <span>✧</span>
        A little magic for the winter nights
        <span>✧</span>
        </div>
    </div>
    <div className="magical-book">
        <div className="book-glow"></div>
        <div className="magic-circle">
        <div className="circle-inner"></div>
    </div>
    <div className="book">
    <div className="book-cover left-cover"></div>
    <div className="book-cover right-cover"></div>
    <div className="book-page left-page">
    <div className="page-decoration">✦</div>
    <div className="magic-writing">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
    </div>
    </div>
    <div className="book-page right-page">
    <div className="page-decoration">✧</div>
    <div className="magic-writing">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
    </div>
    </div>
    <div className="book-spine"></div>
    </div>
    <div className="magic-star star-one">✦</div>
    <div className="magic-star star-two">✧</div>
    <div className="magic-star star-three">✦</div>
    <div className="magic-star star-four">✧</div>
    <div className="magic-star star-five">✦</div>
    </div>
</section>
)
}
export default Hero