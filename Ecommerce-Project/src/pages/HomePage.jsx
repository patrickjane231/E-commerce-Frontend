import { Header } from '../Components/Header'
import './HomePage.css'
import axios from 'axios'; //make request cleaner 
import { useEffect,useState } from 'react'; //lets us control when some code runs
//by default use Effect runs the code everytime when a component is created or updated but we can control it
export function HomePage() {

    // const product= fetch('http://localhost:3000/api/products')
    // .then((response)=> response.json())
    // .then((data)=> console.log(data))
    
    const [products,setProdcuts]=useState([])
    const [cart,setCart]=useState([])

    useEffect(() => {
       axios.get('http://localhost:3000/api/products')
            .then((response) => setProdcuts(response.data))

        axios.get('http://localhost:3000/api/cart-items')
        .then((response)=> setCart(response.data))
    },[]) //runs only one time after the component is created



    return (
        <>
            <title>Ecommerce</title>

            <Header cart={cart} />


            <div className="home-page">
                <div className="products-grid">
                    {products.map((product) => {
                        return (
                            <div key={product.id} className="product-container">
                                <div className="product-image-container">
                                    <img className="product-image"
                                        src={product.image} />
                                </div>

                                <div className="product-name limit-text-to-2-lines">
                                    {product.name}
                                </div>

                                <div className="product-rating-container">
                                    <img className="product-rating-stars"
                                        src={`images/ratings/rating-${product.rating.stars * 10}.png`} />
                                    <div className="product-rating-count link-primary">
                                        {product.rating.count}
                                    </div>
                                </div>

                                <div className="product-price">
                                    ${(product.priceCents / 100).toFixed(2)}
                                </div>

                                <div className="product-quantity-container">
                                    <select>
                                        <option value="1">1</option>
                                        <option value="2">2</option>
                                        <option value="3">3</option>
                                        <option value="4">4</option>
                                        <option value="5">5</option>
                                        <option value="6">6</option>
                                        <option value="7">7</option>
                                        <option value="8">8</option>
                                        <option value="9">9</option>
                                        <option value="10">10</option>
                                    </select>
                                </div>

                                <div className="product-spacer"></div>

                                <div className="added-to-cart">
                                    <img src="images/icons/checkmark.png" />
                                    Added
                                </div>

                                <button className="add-to-cart-button button-primary">
                                    Add to Cart
                                </button>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}