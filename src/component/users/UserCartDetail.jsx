import { Link } from "react-router-dom";
import { DetailContainer3 } from "../ui-element/DetailContainer3";
import { useEffect, useState } from "react";


export default function UserCartDetail({id, quantity}){
    const [item, setItem] = useState([])

    useEffect(() => {
        const fetchItem = async (id) => {
            const response = await fetch(`https://fakestoreapi.com/products/${id}`)
            const {title, price, image} = await response.json()
            setItem({title, price, image})
        }
        fetchItem(id)
    }, [])
    
    return(<>
    <DetailContainer3>
        <div className="left">
                <div className="image-container">
                    <img src={item.image}/>
                </div>
                <div className="product-info">
                    <div className="product-name">
                        <Link to={`/products/details/${id}`}>{item.title}</Link>
                    </div>
                    <div className="quantity">Qty: <span>{quantity}</span></div>
                    <div className="unit-price">Unit Price: $<span>{item.price}</span></div>
                </div>
            </div>
            <div className="total-price">
                Total: <span>$ {quantity*item.price}</span>
            </div>
    </DetailContainer3>
    </>)
}