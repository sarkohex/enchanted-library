import './Categories.css'

const categories = [
{
id: 1,
name: 'Fantasy',
description: 'Magical worlds, mythical creatures and unforgettable adventures.',
icon: '✧',
count: 'Explore magical stories'
},
{
id: 2,
name: 'Classic Literature',
description: 'Timeless masterpieces that shaped the world of literature.',
icon: '❦',
count: 'Discover timeless tales'
},
{
id: 3,
name: 'Philosophy',
description: 'Deep thoughts, meaningful questions and journeys of the mind.',
icon: '☽',
count: 'Explore great ideas'
},
{
id: 4,
name: 'Mystery',
description: 'Hidden secrets, dark mysteries and unexpected discoveries.',
icon: '✦',
count: 'Uncover the unknown'
}
]
function Categories() {
return (
<section className="categories" id="categories">
<div className="categories-heading">
<p className="categories-label">EXPLORE THE UNKNOWN</p>
<h2>Choose Your <span>World</span></h2>
<p className="categories-description">Every genre opens a different door to another world.</p>
</div>
<div className="categories-container">
{categories.map((category) => (
<a href="#books" className="category-card" key={category.id}>
<span className="category-icon">{category.icon}</span>
<h3>{category.name}</h3>
<p>{category.description}</p>
<span className="category-link">{category.count} →</span>
</a>
))}
</div>
</section>
)
}

export default Categories