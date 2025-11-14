import './App.css'
import {useState} from "react";

function App() {
    const [count, setCount] = useState(0);

    const products = [
        {id:1, name: "Kaffee", price: 8, description: "schmeckt gut", isLegal: true},
        {id:2, name: "Tee", price: 5, description: "schmeckt lecker", isLegal: true},
        {id:3, name: "Weed", price: 18, description: "schmeckt hammer", isLegal: false},
    ];

    function onButtonClick() {
        setCount(count + 1);
        console.log("Button clicked", count + 1);
    }

    return (
        <>
            <h1>Test läuft gut denke ich</h1>
            <ProductList products={products} isLegal={true} onButtonClick={onButtonClick} />
            <ShowClicks clicks ={count} />
        </>
    )
}

function ShowClicks({ clicks }) {
    console.log('Es wurde schon', clicks);
    return <p>Es wurde schon {clicks} mal geklickt</p>;
}


function ProductList({products, isLegal, onButtonClick}) {
    const filteredProducts = isLegal
        ? products.filter(product => product.isLegal === isLegal)
        : products;

    if(products.length === 0){
        return(<p>Leider ist die Liste leer</p>);
    }

    return (
        <>
            <ul>
                {filteredProducts.map(product => (
                    <li key={product.id} > {product.name} , {product.price} "€"</li>
                ))}
            </ul>
            <button onClick={onButtonClick}>Bitte klick mich!</button>
        </>
    );
}

export default App;
