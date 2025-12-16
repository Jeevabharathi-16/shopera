const productsMain = document.querySelector(".products-main");
const categories = document.querySelectorAll(".product-categories a");
console.log(categories)

productsMain.innerHTML = "<h1>Loading...</h1>";


(async () => {
    let api_data = await (await fetch("https://fakestoreapi.com/products")).json()
    console.log(api_data);



    let output = "";
    for (const product of api_data) {
        // console.log(product);
        let { id, title, price, description, category, image, rating } = product
        // --- replace your current output += `...` block with this ---
        output += 
        `<div class="col-12 col-sm-6 col-md-4 mb-4">
            <div class="card h-100 position-relative">
                <!-- clicking the image opens product.html?id=ID -->
                <a href="display.html?id=${id}" aria-label="View ${title} details">
                    <img src="${image}" class="card-img-top" alt="${title}">
                </a>

            <div class="card-body d-flex flex-column">
                <h6 class="card-title" style="font-size:0.95rem">${title}</h6>
        
                <p class="card-text mb-2">$${Number(price).toFixed(2)}</p>

                <!-- keep Add to cart working -->
                <button class="btn btn-primary mt-auto" onclick="addToCart(${id})">Add to Cart</button>
            </div>
            </div>
        </div>
    `;
    }

    // All products Category
    let [allproducts] = categories
    allproducts.addEventListener("click", () => {
        window.navigation.reload()
    })
    //display all category data in the ui
    productsMain.innerHTML = output


    // filtering products based on category 
    categories.forEach(option => {
        option.onclick = (e) => {
            e.preventDefault()  // stops page from refresh

            let selected_category = e.target.innerText.toLowerCase();
            console.log(selected_category)

            let filteredProducts = "";

            for (const product of api_data) {
                let { image, title, category, price } = product
                if (selected_category === category) {
                    console.log(category);
                    filteredProducts +=
                        `<div class="col-3">
                        <div class="card"> 
                            <img src="${image}" class="card-img-top" alt="${title}">
                            <div class="card-body">
                                <p class="card-title">${title}</p>
                                <p class="card-title">$${price}</p>
                                <a href="#" class="btn btn-primary">Cart</a>
                            </div>
                        </div>
                    </div>`
                }
                productsMain.innerHTML = filteredProducts
            }
        }
    })

    //search products
    let search = document.getElementById("search-products")
    search.addEventListener("submit", (e) => {
        e.preventDefault()
        let searchProduct = e.target.search.value
        let searchFilter = ""
        for (const product of api_data) {
            let { title, image, price } = product
            if (title.toLowerCase().includes(searchProduct.toLowerCase().trim())) {
                searchFilter +=
                    `<div class="col-3">
                        <div class="card"> 
                            <img src="${image}" class="card-img-top" alt="${title}">
                            <div class="card-body">
                                <p class="card-title">${title}</p>
                                <p class="card-title">$${price}</p>
                                <a href="#" class="btn btn-primary">Cart</a>
                            </div>
                        </div>
                    </div>`
            }
        }
        productsMain.innerHTML = searchFilter || "<h3> No product found</h3>";
    })
})()

//cart
export let cart = []
async function addToCart(id) {
    let api_data = await (await fetch("https://fakestoreapi.com/products")).json()
    for (const product of api_data) {
        if (product.id == id) {
            cart.push(product)
        }
    }
    console.log(cart);
}
