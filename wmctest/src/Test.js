const products = [
    {id:1, name: "Kaffee", price: 8, description: "schmeckt gut", isLegal: true},
    {id:2, name: "Tee", price: 5, description: "schmeckt lecker", isLegal: true},
    {id:3, name: "Weed", price: 18, description: "schmeckt hammer", isLegal: false},
]

const products2 = [
    {id:4, name: "Koks", price: 12, description: "schmeckt yammy", isLegal: false},
    {id:5, name: "Milch", price: 99, description: "schmeckt besser", isLegal: true},
    {id:6, name: "Hafer", price: 22, description: "schmeckt nicht", isLegal: true},
]

const newProducts = [];
for (const product of products) {
    if(product.price >= 10 && product.price <= 20) {
        newProducts.push(product);
    }
}
console.log(newProducts);

const newProducts2 = products
    .filter(product => product.price >= 10 && product.price <= 20)
console.log(newProducts2);

const newProducts3 = products
    .filter(product => product.price < 10)
    .map(product =>({...product, price:product.price *2}))
console.log(newProducts3);

const newProducts4 = [];
for (const product of products){
    if (product.price < 10){
        newProducts4.push({...product, price: product.price * 2});
    }
}
console.log(newProducts4);

const allProducts = [...products, ...products2];
console.log(allProducts);
const allProducts2 = ["Ich bin Chef", ...allProducts];
console.log(allProducts2);

const person = {
    name: "Alfred",
    age: 33,
    hobbies:{run: "yes", swim:"no", game: "yes"},
    address: {city: "New York", country: "USA"}
}
console.log(person);

const person2 = {
    ...person,
    hobbies: {
        ...person.hobbies,
        run: "no",
        swim:"yes",
        game: "no",
    },
    address: {
        ...person.address,
        city: "Wien"
    }
}
console.log(person2);

const numbers = ["Fritz", "Milton", "Irene", "Melanie"];
console.log(numbers);
const [a, ...rest] = numbers;
console.log(a);
console.log(...rest);

function sumAll(...numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    return sum;
}
console.log(sumAll(1,3,4,5));

const newArray = products.reduce((total, product) =>total + product.price, 0);
console.log(newArray);
