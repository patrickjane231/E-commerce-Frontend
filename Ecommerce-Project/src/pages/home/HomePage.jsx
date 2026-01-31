import { Header } from '../../Components/Header'
import { formatMoney } from '../../utils/money';
import './HomePage.css'
import axios from 'axios'; //make request cleaner 
import { useEffect,useState } from 'react'; //lets us control when some code runs
import { HomeProductsGrid } from './HomeProductsGrid';
//by default use Effect runs the code everytime when a component is created or updated but we can control it
export function HomePage({cart}) {

    // const product= fetch('http://localhost:3000/api/products')
    // .then((response)=> response.json())
    // .then((data)=> console.log(data))
    
    const [products,setProdcuts]=useState([])

    useEffect(() => {
       axios.get('/api/products')
            .then((response) => setProdcuts(response.data))
    },[]) //runs only one time after the component is created



    return (
        <>
            <title>Ecommerce</title>

            <Header cart={cart} />


            <div className="home-page">
                <HomeProductsGrid products={products} />
            </div>
        </>
    )
}