import './Contact.css'

function Contact() {
return (
<section className="contact" id="contact">
<div className="contact-heading">
<p className="contact-label">SEND US A MESSAGE</p>
<h2>Let's Start a <span>Conversation</span></h2>
<p className="contact-description">Have a question or a book recommendation? We'd love to hear from you.</p>
</div>
<div className="contact-container">
<div className="contact-info">
<span className="contact-symbol">✉</span>
<h3>A Message Between Pages</h3>
<p>Every great story begins with a conversation. Send us a message and become part of our little world of magic.</p>
<div className="contact-detail">
<span>✦</span>
<p>For book lovers and curious minds</p>
</div>
<div className="contact-detail">
<span>✦</span>
<p>Share your favorite stories with us</p>
</div>
</div>
<form className="contact-form">
<label htmlFor="name">Your Name</label>
<input type="text" id="name" placeholder="Enter your name" />
<label htmlFor="email">Your Email</label>
<input type="email" id="email" placeholder="Enter your email" />
<label htmlFor="subject">Subject</label>
<input type="text" id="subject" placeholder="What is this about?" />
<label htmlFor="message">Your Message</label>
<textarea id="message" rows="5" placeholder="Write your message here..."></textarea>
<button type="submit">Send Message →</button>
</form>
</div>
</section>
)
}

export default Contact