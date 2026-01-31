import { useEffect, useState } from 'react';
import { Header } from '../Components/Header'
import './TrackingPage.css'
import { useParams } from 'react-router'
import { Link } from 'react-router';
import axios from 'axios';
import dayjs from 'dayjs';

export function TrackingPage({ cart }) {
    const { orderId, productId } = useParams();
    const [ order, setOrder ] = useState(null)

    console.log('this is shit')
    console.log(orderId, productId)

    useEffect(() => {

        const orderData = async () => {
            const response = await axios.get(`/api/orders/${orderId}?expand=products`)
            setOrder(response.data)
        }

        orderData()
    }, [orderId])


    if (!order) {
        return null
    }

    const orderProduct = order.products.find((orderProduct) => {
        return orderProduct.productId === productId;
    });

    const totalDeliveryTimeMs=orderProduct.estimatedDeliveryTimeMs-order.orderTimeMs
    const timePassed=dayjs().valueOf()-order.orderTimeMs
    let deliveryProgress=(timePassed/totalDeliveryTimeMs)*100

    if(deliveryProgress>100){
        deliveryProgress=100
    }

    const isPreparing = deliveryProgress < 33
    const isShipped = deliveryProgress >=33 && deliveryProgress <100
    const isDelivered=deliveryProgress===100

    return (
        <>
            <Header cart={cart} />

            <div className="tracking-page">
                <div className="order-tracking">
                    <Link to="/orders" className="back-to-orders-link link-primary" href="/orders">
                        View all orders
                    </Link>

                    <div className="delivery-date">
                         {deliveryProgress===100? 'Deliverd on' : 'Arriving on'} {dayjs(orderProduct.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                    </div>

                    <div className="product-info">
                        {orderProduct.product.name}
                    </div>

                    <div className="product-info">
                        Quantity: {orderProduct.quantity}
                    </div>

                    <img className="product-image" src={orderProduct.product.image} />

                    <div className={`progress-labels-container ${isPreparing && 'current-status'}`}>
                        <div className="progress-label">
                            Preparing
                        </div>
                        <div className={`progress-labels-container ${isShipped && 'current-status'}`}>
                            Shipped
                        </div>
                        <div className={`progress-labels-container ${isDelivered && 'current-status'}`}>
                            Delivered
                        </div>
                    </div>

                    <div className="progress-bar-container">
                        <div className="progress-bar" style={{width : `${deliveryProgress}%`}}></div>
                    </div>
                </div>
            </div>
        </>
    )
}