
import './CheckoutPage.css'
import './checkout-header.css'
import { formatMoney } from '../../utils/money'
import { useState, useEffect } from 'react'
import axios from 'axios'
import dayjs from 'dayjs'
import { CheckoutHeader } from './CheckoutHeader'
import { OrderSummary } from './OrderSummary'
import { PaymentSummary } from './PaymentSummary'

export function CheckoutPage({ cart ,fetchCartData}) {

    const [deliveryOptions, setDeliveryOptions] = useState([])
    const [paymentSummary, setPaymentSummary] = useState(null)



    useEffect(() => {

        const fetchAppData=async function () {
            
        let response= await   axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
                setDeliveryOptions(response.data)
    
          response = await  axios.get('./api/payment-summary')
                setPaymentSummary(response.data)
        }

        fetchAppData()
    }, [cart])//re-runs it as soon as there's change in cart(doing this for payment summary)

    
    return (
        <>
            <title>Checkout</title>
            <CheckoutHeader />

            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">

                    <OrderSummary deliveryOptions={deliveryOptions} cart={cart} fetchCartData={fetchCartData} />
                    <PaymentSummary paymentSummary={paymentSummary} fetchAppData={fetchCartData} fetchCartData={fetchCartData}/>
                </div>
            </div>
        </>
    )
}