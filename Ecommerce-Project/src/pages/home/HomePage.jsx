import { Header } from '../../Components/Header'
import { formatMoney } from '../../utils/money';
import './HomePage.css'
import axios from 'axios'; //make request cleaner 
import { useEffect, useState } from 'react'; //lets us control when some code runs
import { HomeProductsGrid } from './HomeProductsGrid';
import { useSearchParams } from 'react-router';
//by default use Effect runs the code everytime when a component is created or updated but we can control it
export function HomePage({ cart,fetchCartData }) {

    // const product= fetch('http://localhost:3000/api/products')
    // .then((response)=> response.json())
    // .then((data)=> console.log(data))

    const [searchParams]=useSearchParams()
    const search=searchParams.get('search')

    const [products, setProdcuts] = useState([])

    useEffect(() => {

        const fetchHomeData = async function () {
            const urlPath=search ? `/api/products?search=${search}` : '/api/products' //we used async in a function inside useEffect because if we didn't used it inside the function it would have violated useEffect rules
            const response = await axios.get(urlPath)
            //it would have return a promise since await is being used, so rule is use Effect shouldn't return anyting
            setProdcuts(response.data)
        }

        fetchHomeData()
    }, [search]) //runs only one time after the component is created



    return (
        <>
            <title>Ecommerce</title>

            <Header cart={cart} />


            <div className="home-page">
                <HomeProductsGrid products={products} fetchCartData={fetchCartData} />
            </div>
        </>
    )
}