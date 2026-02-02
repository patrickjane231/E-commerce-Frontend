import { useEffect, useState } from 'react'
import './App.css'
import { HomePage } from './pages/home/HomePage.jsx'
import { Routes, Route } from 'react-router'
import { CheckoutPage } from './pages/checkout/CheckoutPage.jsx'
import { Orders } from './pages/Orders'
import { TrackingPage } from './pages/TrackingPage.jsx'
import axios from 'axios'


/* Routing => helps to create multiple pages using 1 html file 
changes in the files will relfect in all pages(Aka SPA (single page application))
download react-router (package) */

//Routes componemt tells react all the pages that are in our webiste
//To add a page we use another component called Route, Route is basically a page,
//  it basically adds a page to our website
//path tells url path of the page(for Homepage url path is empty so '/')
// element=> tells react which component or element to dispaly
// index= path="/"
function App() {
  const [cart, setCart] = useState([]);
  const fetchCartData = async function () {

    const response = await axios.get('/api/cart-items?expand=product'); //expand=product is a query param and it add more info with the req
    setCart(response.data)
  }
  useEffect(() => {

    fetchCartData()
  }, [])

  return (
    <Routes>
      <Route index element={<HomePage cart={cart} fetchCartData={fetchCartData} />} />
      <Route path="checkout" element={<CheckoutPage cart={cart} fetchCartData={fetchCartData} />} />
      <Route path="orders" element={<Orders cart={cart} fetchCartData={fetchCartData} />} />
      <Route path="tracking/:orderId/:productId" element={<TrackingPage cart={cart} />} />
    </Routes>
  )
}

export default App
