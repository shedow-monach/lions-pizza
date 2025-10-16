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
        image: 'https://media.istockphoto.com/id/1280329631/photo/margherita-pizza-at-home.jpg?s=612x612&w=0&k=20&c=ws-a__g62d_1i_s-S6_i5s4-s4_rs03Uv_iNA4-BDo='
    },
    {
        name: 'Pepperoni',
        price: 'R270',
        description: 'Spicy pepperoni slices with a zesty tomato sauce.',
        image: 'https://media.istockphoto.com/id/1349383878/photo/a-lot-of-pizza.jpg?s=612x612&w=0&k=20&c=3f_n_2-X-jO-5K_3_b-V-5g-u_6hnqK5g_L8g70r-ME='
    },
    {
        name: 'Veggie Supreme',
        price: 'R252',
        description: 'A delicious mix of bell peppers, onions, olives, and mushrooms.',
        image: 'https://media.istockphoto.com/id/1083487948/photo/vegetarian-pizza-with-zucchini-tomato-peppers-and-olives.jpg?s=612x612&w=0&k=20&c=k3h2c_aA2yJ-ft-p_2tVIuT01-iFNh24CRh2aG1g2-c='
    },
    {
        name: 'Hawaiian',
        price: 'R288',
        description: 'A tropical delight with ham, pineapple, and a sweet and sour sauce.',
        image: 'https://media.istockphoto.com/id/503580374/photo/pizza-hawaiian.jpg?s=612x612&w=0&k=20&c=g-s1f-3G-m_u_d_h_a-z-i-t_g_e-y_a_j_o-w_k_a-s-I='
    },
    {
        name: 'BBQ Chicken',
        price: 'R306',
        description: 'Grilled chicken, red onions, and cilantro with a tangy BBQ sauce.',
        image: 'https://media.istockphoto.com/id/498282372/photo/bbq-chicken-pizza.jpg?s=612x612&w=0&k=20&c=qT-_D-1g-P-k_T-y_I-o-y_T-o-w_k_a-s-I-q-w_k_a-s-I='
    },
    {
        name: 'Meat Lover\'s',
        price: 'R324',
        description: 'A carnivore\'s dream with pepperoni, sausage, ham, and bacon.',
        image: 'https://media.istockphoto.com/id/1296799958/photo/meat-lovers-pizza.jpg?s=612x612&w=0&k=20&c=p-q_q_j_c-d_d_q-w_k_a-s-I-q-w_k_a-s-I-q-w_k_a-s-I='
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
