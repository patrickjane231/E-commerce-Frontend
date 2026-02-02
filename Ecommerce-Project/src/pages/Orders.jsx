
import './Orders.css'
import { Header } from '../Components/Header'
import { useState, useEffect, Fragment } from 'react'
import axios from 'axios'
import dayjs from 'dayjs'
import { formatMoney } from '../utils/money'
import { OrderGrid } from './OrdersGrid'

export function Orders({ cart, fetchCartData }) {

    const [orders, setOrders] = useState([])

    useEffect(() => {
        axios.get('/api/orders?expand=products')
            .then((response) => setOrders(response.data))
    }, [])


    return (
        <>

            <Header cart={cart} />
            <OrderGrid orders={orders} fetchCartData={fetchCartData}/>
        </>
    )
}