let productContainer = document.getElementById("productsContainer");
let cartCount = document.getElementById("cartCount");
let totalPrice = document.getElementById("totalPrice");
let orderModal = document.querySelector(".order-modal");
let newOrderButton = document.querySelector(".btn-new-order");
let orderModalContainer = document.querySelector(".container-order-modal");
let confirmOrder = document.querySelector(".btn");
let emptyCart = document.querySelector(".group-svg");
let groupOrderTotal = document.querySelector(".group-order-total");
let carbonNeutral = document.querySelector(".carbon-neutral");
let btnOrder = document.querySelector(".btn-order");
let containerDetailsCart = document.querySelector(".container-details-cart");

newOrderButton.addEventListener("click", function() {
    cart = [];
    renderCart();
    orderModal.close();
})
// USE API
const urlApi = './data.json';
let cart = [];
let productButtons = [];
async function fetchDessert(){
    try {
        const response = await fetch(urlApi);
        const data = await response.json();

        data.forEach(item => {
            // creat Element
            const article = document.createElement("article");
            article.classList.add("product-card");
            const div = document.createElement("div");
            div.classList.add("img-container");

            const picture = document.createElement("picture");
            const sourceMobile = document.createElement("source");
            sourceMobile.media = "(max-width: 600px)";
            sourceMobile.srcset = item.image.mobile;

            const sourceTablet = document.createElement("source");
            sourceTablet.media = "(max-width: 900px)";
            sourceTablet.srcset = item.image.tablet;

            const img = document.createElement("img");
            img.src = item.image.desktop;
            img.alt = item.name;

            picture.append(sourceMobile, sourceTablet, img);


            div.appendChild(picture);
            article.appendChild(div);

            const button = document.createElement("button");
            button.classList.add("add-to-cart");

            productButtons.push({
                id: item.id,
                product: item,
                button: button,
                currentElement: button,
                image: img,
            });

            const cartIcon = `
            <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" fill="none"
               viewBox="0 0 21 20">
               <g fill="#C73B0F" clip-path="url(#a)">
                   <path d="M6.583 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM15.334 18.75a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM3.446 1.752a.625.625 0 0 0-.613-.502h-2.5V2.5h1.988l2.4 11.998a.625.625 0 0 0 .612.502h11.25v-1.25H5.847l-.5-2.5h11.238a.625.625 0 0 0 .61-.49l1.417-6.385h-1.28L16.083 10H5.096l-1.65-8.248Z"/>
                      <path d="M11.584 3.75v-2.5h-1.25v2.5h-2.5V5h2.5v2.5h1.25V5h2.5V3.75h-2.5Z"/>
               </g>
               <defs>
                  <clipPath id="a">
                       <path fill="#fff" d="M.333 0h20v20h-20z"/>
                  </clipPath>
               </defs>
            </svg>
            `;
            button.innerHTML = `${cartIcon} Add to Cart`;
            div.appendChild(button);

            const p = document.createElement("p");
            p.classList.add("dessertName");
            p.textContent = item.category;

            const h3 = document.createElement("h3");
            h3.classList.add("title");
            h3.textContent = item.name;

            const p2 = document.createElement("p");
            p2.classList.add("price");
            p2.textContent = `$${item.price.toFixed(2)}`;

            article.appendChild(p)
            article.appendChild(h3)
            article.appendChild(p2)

            productContainer.appendChild(article);

            // Create Events
            button.addEventListener("click", () => {
                const existingItem = cart.find(product => product.id === item.id);

                if (existingItem) {
                    existingItem.quantity += 1;
                }else {
                    cart.push({
                        ...item,
                        quantity: 1,
                    });
                }
                renderCart();
            })
            changeButtonStatus(item, productButtons[productButtons.length - 1]);
        });
        loadCart();
    }catch (err) {
        console.log(err);
    }
}
fetchDessert();

// create cart
function renderCart() {
    let cartItems = document.querySelector("#cartItems");
    cartItems.innerHTML = "";

    if (cart.length === 0){
        emptyCart.style.display = "block";
        groupOrderTotal.style.display = "none";
        carbonNeutral.style.display = "none";
        btnOrder.style.display = "none";
        containerDetailsCart.style.borderBottom = "none";
    }else {
        emptyCart.style.display = "none";
        groupOrderTotal.style.display = "block";
        carbonNeutral.style.display = "block";
        btnOrder.style.display = "block";
        containerDetailsCart.style.borderBottom = "1px solid var(--rose-100)";
    }

    cart.forEach(item => {
        const div = document.createElement('div');
        div.classList.add("container-details-cart");

        const div2 = document.createElement('div');
        div2.classList.add("details-cart");

        const p = document.createElement("p");
        p.classList.add("title-dessert");
        p.textContent = item.name;

        const div3 = document.createElement("div");
        div3.classList.add("group-desc-dessert");

        const span = document.createElement("span");
        span.classList.add("count");
        span.textContent = `${item.quantity}x`;

        const span2 = document.createElement("span");
        span2.classList.add("price");
        span2.textContent = `@ $${item.price.toFixed(2)}`;

        const span3 = document.createElement("span");
        span3.classList.add("total-price");
        span3.textContent = `$${(item.price * item.quantity).toFixed(2)}`;

        const deleteButton = document.createElement("button");
        deleteButton.classList.add("delete-item");
        deleteButton.setAttribute("type", "button");
        deleteButton.setAttribute("aria-label", `Remove ${item.name}`);

        const deleteIcon = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="10" height="10" fill="none" viewBox="0 0 10 10">
            <path fill="#CAAFA7"
                  d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"/>
        </svg>
        `;

        deleteButton.innerHTML = deleteIcon;

        div.appendChild(div2);
        div.appendChild(deleteButton);

        div2.appendChild(p);
        div2.appendChild(div3);

        div3.appendChild(span);
        div3.appendChild(span2);
        div3.appendChild(span3);

        cartItems.appendChild(div);
        // delete icon
        deleteButton.addEventListener("click", () => {
            let cartFiltered = cart.filter(product => product.id !== item.id);
            cart = cartFiltered
            renderCart();
        })
    });
    let totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerHTML = `(${totalQuantity})`;

    let finalPrice = cart.reduce((sum, item) => {
        return sum + item.quantity * item.price
    }, 0);

    totalPrice.textContent = `$${finalPrice.toFixed(2)}`;

    productButtons.forEach(item => {
        changeButtonStatus(item.product, item)
    });
    saveCart();
}
// change button
function changeButtonStatus(product, buttonInfo) {
    const existingStatus = cart.find(item => product.id === item.id);

    const originalButton = buttonInfo.button;
    const currentElement = buttonInfo.currentElement;
    const image = buttonInfo.image;

    if (existingStatus) {
        image.classList.add("selected");
        if (currentElement === originalButton) {
            const decrementButton = document.createElement("button");
            decrementButton.classList.add("decrement");
            decrementButton.textContent = "-";

            const span = document.createElement("span");
            span.classList.add("quantity");
            span.textContent = existingStatus.quantity;

            const incrementButton = document.createElement("button");
            incrementButton.classList.add("increment");
            incrementButton.textContent = "+";

            const div = document.createElement("div");
            div.classList.add("quantity-control");

            div.appendChild(decrementButton);
            div.appendChild(span);
            div.appendChild(incrementButton);

            currentElement.replaceWith(div);
            buttonInfo.currentElement = div;

            incrementButton.addEventListener("click", () => {
                const cartItem = cart.find(item => item.id === product.id);

                if (cartItem) {
                    cartItem.quantity += 1;
                    renderCart();
                }
            });

            decrementButton.addEventListener("click", () => {
                const cartItem = cart.find(item => item.id === product.id);

                if (cartItem) {
                    if (cartItem.quantity > 1) {
                        cartItem.quantity -= 1;
                    }else {
                        cart = cart.filter(item => item.id !== product.id);
                    }
                    renderCart();
                }
            });
        }else {
            currentElement.querySelector(".quantity").textContent = existingStatus.quantity;
        }
    }else if(currentElement !== originalButton) {
        currentElement.replaceWith(originalButton);
        buttonInfo.currentElement = originalButton;
        image.classList.remove("selected");
    }
}
confirmOrder.addEventListener("click", () => {
    renderOrderModal()
    orderModal.showModal();
})
// display Modal
function renderOrderModal() {
    const totalPriceModal = document.querySelector(".totalPrice-modal");

    const total = cart.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    },0);
    totalPriceModal.textContent = `$${total.toFixed(2)}`;

    orderModalContainer.querySelectorAll(".modal-item")
        .forEach(item => item.remove());

    cart.forEach(item => {
        const modalItem = document.createElement("div");
        modalItem.classList.add("modal-item");

        const modalItemDetail = document.createElement("div");
        modalItemDetail.classList.add("modal-item-details");

        const imageContainer = document.createElement("div");
        imageContainer.classList.add("img-order");

        const img = document.createElement("img");
        img.src = item.image.thumbnail;
        img.alt = item.name;

        imageContainer.appendChild(img)

        const orderDetails = document.createElement("div");
        orderDetails.classList.add("order-details");

        const title = document.createElement("h3");
        title.textContent = item.name;
        const price = document.createElement("p");
        price.textContent = `${item.quantity} x $${item.price.toFixed(2)}`;

        const itemTotal = document.createElement("span");
        itemTotal.classList.add("modal-item-total");
        itemTotal.textContent = `$${(item.quantity * item.price).toFixed(2)}`;

        orderDetails.appendChild(title)
        orderDetails.appendChild(price)

        modalItemDetail.appendChild(imageContainer)
        modalItemDetail.appendChild(orderDetails)

        modalItem.appendChild(modalItemDetail)
        modalItem.appendChild(itemTotal);

        const orderTotal = orderModalContainer.querySelector(".order-total-modal")
        orderModalContainer.insertBefore(modalItem, orderTotal)
    })
}
// save cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart))
}
function loadCart() {
    const savedCart = localStorage.getItem("cart")
    if (savedCart) {
        cart = JSON.parse(savedCart);
        renderCart()
    }
}