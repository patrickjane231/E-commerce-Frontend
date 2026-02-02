import dayjs from "dayjs"
import { formatMoney } from "../../utils/money"
import { DeliveryOptions } from "./DeliveryOptions"
import axios from "axios"
import { useState } from "react"

export function OrderSummary({ deliveryOptions, cart, fetchCartData }) {



    return (
        <div className="order-summary">

            {deliveryOptions.length > 0 && cart.map((cartItem) => {
                const [quantity, setQuantity] = useState(cartItem.quantity)

                const [isUpdating, setUpdate] = useState(false)

               async function toggleUpdate() {
                    if (isUpdating) {
                        await axios.put(`/api/cart-items/${cartItem.productId}`, {
                            quantity: Number(quantity),
                        });

                        await fetchCartData();
                        setUpdate(false);
                    } else {
                        setUpdate(true)
                    }
                }
                const selectedDeliveryOption = deliveryOptions.find((deliveryOption) => {
                    return deliveryOption.id === cartItem.deliveryOptionId
                })

                function checkInput(event) {
                    console.log(event.target.value)
                    setQuantity(event.target.value)
                    console.log(quantity)
                }

                async function enterOrCanel(event){
                    if(event.key==='Enter'){
                        toggleUpdate()
                    }
                    else if(event.key==='Escape'){
                        setQuantity(cartItem.quantity)
                        setUpdate(false)
                    }
                }


                const deleteReq = async () => {
                    await axios.delete(`/api/cart-items/${cartItem.productId}`)
                    await fetchCartData()
                }

                return (
                    <div className="cart-item-container">
                        <div className="delivery-date">
                            {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format('dddd, MMMM D')}
                        </div>

                        <div className="cart-item-details-grid">
                            <img className="product-image"
                                src={cartItem.product.image} />

                            <div className="cart-item-details">
                                <div className="product-name">
                                    {cartItem.product.name}
                                </div>
                                <div className="product-price">
                                    ${formatMoney(cartItem.product.priceCents)}
                                </div>
                                <div className="product-quantity">
                                    <div className="quantity-row">
                                        <span>
                                            Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                                        </span>

                                        {isUpdating && (
                                            <input className="quantity-input" type="text" value={quantity} onChange={checkInput}
                                            onKeyDown={enterOrCanel} />
                                        )}

                                        <span className="update-quantity-link link-primary" onClick={toggleUpdate}>
                                            Update
                                        </span>

                                        <span className="delete-quantity-link link-primary" onClick={deleteReq}>
                                            Delete
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <DeliveryOptions deliveryOptions={deliveryOptions} cartItem={cartItem} fetchCartData={fetchCartData} />
                        </div>
                    </div>
                )
            })}
        </div>
    )
}