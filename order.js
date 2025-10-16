document.addEventListener("DOMContentLoaded", () => {
    const orderForm = document.querySelector("#order-form form");

    if (orderForm) {
        orderForm.addEventListener("submit", (event) => {
            event.preventDefault();

            // --- Get Form Values ---
            const name = document.getElementById("name").value;
            const phone = document.getElementById("phone").value;
            const address = document.getElementById("address").value;
            const pizzaSelection = document.getElementById("pizza-selection").value;
            
            const sizeElement = document.querySelector('input[name="size"]:checked');
            const size = sizeElement ? sizeElement.value : 'Not specified';

            const toppings = [];
            document.querySelectorAll('input[name="toppings"]:checked').forEach(topping => {
                toppings.push(topping.value);
            });
            const extraToppings = toppings.length > 0 ? toppings.join(', ') : 'None';

            const specialInstructions = document.getElementById("special-instructions").value || 'None';

            // --- Construct WhatsApp Message ---
            let message = `Hello! I'd like to place a new order:\n\n`;
            message += `*Customer:* ${name}\n`;
            message += `*Phone:* ${phone}\n`;
            message += `*Delivery Address:* ${address}\n\n`;
            message += `*Pizza:* ${pizzaSelection}\n`;
            message += `*Size:* ${size}\n`;
            message += `*Extra Toppings:* ${extraToppings}\n`;
            message += `*Special Instructions:* ${specialInstructions}\n\n`;
            message += `Please confirm my order.`;

            // --- Redirect to WhatsApp ---
            const whatsappNumber = "+27731480106"; // Replace with your WhatsApp number
            const encodedMessage = encodeURIComponent(message);
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            window.location.href = whatsappUrl;
        });
    }
});
