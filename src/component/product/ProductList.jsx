import { useDispatch, useSelector } from "react-redux";
import ProductItem from "./ProductItem";
import { useEffect } from "react";
import { getAllProductThunk } from "../../store/product-slice"


export default function ProductList(){
    const dispatch = useDispatch()
    const products = useSelector(state => state.product.products)

    useEffect(() => { 
        dispatch(getAllProductThunk())
    }, [])

    function iterate (products) {
        const elements = []        
        for(let product of products){
            const {id, title, price, image, rating:{rate, count}} = product
            elements.push(<ProductItem key={id} id={id} img={image} name={title} rate={rate} price={price} count={count}></ProductItem>)
        }
        return(<>{elements}</>)
    }

    return(<>
    
        {iterate(products)}
    
    </>)
}