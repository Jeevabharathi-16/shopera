const productsMain = document.querySelector(".print");

productsMain.innerHTML = "<h2>Loading...</h2>";

(async () => {

    let data = await (await fetch("https://fakestoreapi.com/products")).json();

    // Get only electronics
    let electronics = data.filter(item => item.category === "electronics");

    let output = '<div class="row">';  // <-- row start

    for (const product of electronics) {
        const { image, title, price } = product;

        output += `
            <div class="col-4 mb-4">
                <div class="card h-100"> 
                    <img src="${image}" class="card-img-top" alt="${title}">
                    <div class="card-body">
                        <p class="card-title">${title}</p>
                        <p class="card-title">$${price}</p>
                        <a href="#" class="btn btn-primary">Cart</a>
                    </div>
                </div>
            </div>`;
    }

    output += "</div>";  // <-- row end

    productsMain.innerHTML = output;

})();
