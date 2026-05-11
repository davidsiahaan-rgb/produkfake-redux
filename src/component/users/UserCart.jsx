import BaseButton from "../ui-element/BaseButton"
import { BoxList } from "../ui-element/BoxList"
import { Link, useParams } from "react-router-dom"
import UserCartRow from "./UserCartRow"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { getCartByUserThunk, getUserCartNameThunk } from "../../store/cart-slice"

export default function UserCart(){
    const {userId} = useParams()
    const dispatch = useDispatch()
    const carts = useSelector(state => state.cart.carts)
    const header = useSelector(state => state.cart.header)

    useEffect(() => {
        dispatch(getCartByUserThunk(userId))
    }, [dispatch])

    useEffect(() => {
        dispatch(getUserCartNameThunk(userId))
    }, [userId])
    
    function iterate(carts){ 
        const elements = []
        for(let cart of carts){   
            if(cart.userId == userId){
                const {id, date, products} = cart 
                elements.push(<UserCartRow key={id} date={date} products={products}></UserCartRow>)
            }
        }
        return (<>{elements}</>)
    }

    return(<>
    <div>
        <BoxList>
            <div className="left">
                    <div className="name">{header.firstname} {header.lastname}</div>
                    <div className="username">
                        <span>username: </span>
                        <span>{header.username}</span>
                    </div>
                    <div className="email">
                        <span>email: </span>
                        <span>{header.email}</span>
                    </div>
                </div>
                <div className="right">
                    <BaseButton as={Link} to={`/users`}>Back</BaseButton>
                </div>
        </BoxList>
    </div>
    <div>
        {iterate(carts)}
    </div>
    </>)
}