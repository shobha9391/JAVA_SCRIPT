let api = fetch('https://api.github.com/users');
console.log(api);


let jsonFormatData = api.then(res=>{
    return res.json();
})
console.log(jsonFormatData);
jsonFormatData.then(data=>{
    console.log(data);
    let imageContainer = document.getElementById("imageContainer");
    data.map(user=>imageContainer.innerHTML+=`<img src = ${user.avatar_url} alt = ${user.login}>`);
});

let productsApi = fetch("https://fakestoreapi.com/products");
productsApi.then(res=>res.json()).then(products=>
    {console.log(products);
let maleProductsContainer = document.getElementById("maleProductsContainer");
 products.filter(product=>product.category==="men's clothing")
   .map(male=>maleProductsContainer.innerHTML+=`<img src=${male.image} alt=${male.title}><p>Price: $${male.price}</p></div>`);
});
productsApi.catch(err=>console.log(err))
//----------------------------------------------------------------------------------------------------------------
let placeholder = fetch("https://jsonplaceholder.typicode.com/users");
console.log(placeholder);
 let placeholderJson = placeholder.then(res=>res.json());
 console.log(placeholderJson);
 placeholderJson.then(data=>console.log(data));
    placeholder.catch(err=>console.log(err));
    


