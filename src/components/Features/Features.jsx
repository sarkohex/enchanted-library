import './Features.css'

const features = [
{
id: 1,
icon: '✧',
title: 'Carefully Selected',
description: 'A special collection of timeless classics, magical adventures and unforgettable stories.'
},
{
id: 2,
icon: '❦',
title: 'A World of Genres',
description: 'Explore fantasy, philosophy, mystery and many more literary worlds.'
},
{
id: 3,
icon: '☽',
title: 'Made for Book Lovers',
description: 'A cozy digital sanctuary created for curious minds and passionate readers.'
}
]
function Features() {
return (
<section className="features">
<div className="features-heading">
<p className="features-label">THE MAGIC WITHIN</p>
<h2>Why Choose Our <span>Library?</span></h2>
<p className="features-description">Every detail is designed to make your reading journey special.</p>
</div>
<div className="features-container">
{features.map((feature) => (
<div className="feature-card" key={feature.id}>
<div className="feature-icon">{feature.icon}</div>
<h3>{feature.title}</h3>
<p>{feature.description}</p>
<div className="feature-decoration">✦</div>
</div>
))}
</div>
</section>
)
}

export default Features