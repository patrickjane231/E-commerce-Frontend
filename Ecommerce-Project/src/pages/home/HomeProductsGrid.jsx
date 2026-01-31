import dayjs from "dayjs"
import { formatMoney } from "../../utils/money"
import axios from "axios"
import { useState } from "react"
import { Products } from "./Products"

export function HomeProductsGrid({products,fetchCartData}) {

    
    return (
        <div className="products-grid">
            {products.map((product) => {
                return (
                    <Products key={product.id} product={product} fetchCartData={fetchCartData}/>
                )
            })}
        </div>
    )
}