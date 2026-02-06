let categoryContainer = document.querySelector(".category-container")
let productContainer = document.querySelector(".product-container")


async function getAllCategories(url) {
    let response = await fetch(`https://electronic-products-api-1.onrender.com/api/categories`)
    let information = await response.json();
    let buttons = information.data.map(item => {
        return `<button class="itemBtn" onclick="getAllProduct('${item}')">${item}</button>`;
    })

    categoryContainer.innerHTML = buttons.join("")

}


getAllCategories()



async function getAllProduct(categoryName) {
    let response = await fetch(
        `https://electronic-products-api-1.onrender.com/api/products?category=${categoryName}`
    );
    let products = await response.json();
    console.log(products)

    renderProducts(products.data);
}


function renderProducts(products) {
    let product = products.map(item => {
        return `
            <div class="col-md-3">
                <div class="card p-2">
                    <img src="${item.images[0]}" class="img-fluid" />
                    <h6 class="mt-2">${item.title}</h6>
                    <p>${item.price} ₼</p>
                </div>
            </div>
        `;
    }).join("");
    
    productContainer.innerHTML = product

}

