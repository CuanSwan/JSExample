async function getProduct(){
    const product = await fetch("https://fakestoreapi.com/products");
    const json =  await product.json();
    for (let i = 0; i< json.length; i++){
        createProductDisplay(json[i])
    }
}

function createProductDisplay(productInfo){
    const display = document.getElementById("product");
    const productContainer = document.createElement("div")
    const title = document.createElement("h2");
    const price = document.createElement("p");
    const description = document.createElement("p");
    const image = document.createElement("img");
    title.classList.add("title")
    image.classList.add("image")
    description.classList.add("description")
    price.classList.add("price")
    title.innerHTML = productInfo.title;
    price.innerHTML = productInfo.price;
    description.innerHTML = productInfo.description;
    image.src = productInfo.image;
    productContainer.appendChild(title);
    productContainer.appendChild(image);
    productContainer.appendChild(price);
    productContainer.appendChild(description);
    display.appendChild(productContainer)
}

getProduct()
