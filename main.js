// Pizza Menu Web Component
class PizzaItem extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const name = this.getAttribute('name');
        const price = this.getAttribute('price');
        const description = this.getAttribute('description');
        const image = this.getAttribute('image');

        this.shadowRoot.innerHTML = `
            <style>
                .pizza-item {
                    text-align: center;
                }
                img {
                    width: 100%;
                    height: 200px;
                    object-fit: cover;
                }
                h3 {
                    font-size: 1.5rem;
                    margin: 1rem 0 0.5rem;
                }
                .price {
                    font-size: 1.2rem;
                    color: var(--primary-color);
                    font-weight: bold;
                    margin-bottom: 0.5rem;
                }
                p {
                    font-size: 1rem;
                    padding: 0 1rem;
                }
            </style>
            <div class="pizza-item">
                <img src="${image}" alt="${name}">
                <h3>${name}</h3>
                <p class="price">${price}</p>
                <p>${description}</p>
            </div>
        `;
    }
}

customElements.define('pizza-item', PizzaItem);

// Populate Menu
const menuItems = [
    {
        name: 'Margherita',
        price: 'R234',
        description: 'Classic tomato sauce, mozzarella, and fresh basil.',
        image: '/Margherita.png'
    },
    {
        name: 'Pepperoni',
        price: 'R270',
        description: 'Spicy pepperoni slices with a zesty tomato sauce.',
        image: 'Pepperoni.png'
    },
    {
        name: 'Veggie Supreme',
        price: 'R252',
        description: 'A delicious mix of bell peppers, onions, olives, and mushrooms.',
        image: 'Veggie Supreme.png'
    },
    {
        name: 'Hawaiian',
        price: 'R288',
        description: 'A tropical delight with ham, pineapple, and a sweet and sour sauce.',
        image: 'Hawaiian.png'
    },
    {
        name: 'BBQ Chicken',
        price: 'R306',
        description: 'Grilled chicken, red onions, and cilantro with a tangy BBQ sauce.',
        image: 'BBQ Chicken.png'
    },
    {
        name: 'Meat Lover\'s',
        price: 'R324',
        description: 'A carnivore\'s dream with pepperoni, sausage, ham, and bacon.',
        image: 'Meat Lover.png'
    },
    {
        name: 'Cheese',
        price: 'R260',
        description: 'A cheese lover\'s dream with a blend of four delicious cheeses.',
        image: 'cheese.png'
    }
];

const menuContainer = document.getElementById('menu-items');

if (menuContainer) {
    menuItems.forEach(item => {
        const pizzaItem = document.createElement('pizza-item');
        pizzaItem.setAttribute('name', item.name);
        pizzaItem.setAttribute('price', item.price);
        pizzaItem.setAttribute('description', item.description);
        pizzaItem.setAttribute('image', item.image);
        menuContainer.appendChild(pizzaItem);
    });
}
