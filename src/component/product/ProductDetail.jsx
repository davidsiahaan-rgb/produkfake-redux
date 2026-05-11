import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { Link, useParams } from "react-router-dom"
import { getAllProductDetailsThunk } from "../../store/product-slice"
import { ImageContainer } from "../ui-element/ImageContainer"
import { DetailContainer } from "../ui-element/DetailContainer"

function iterate(rating){
    const elements = []
    const rate = Math.round(rating)
    for(let i=0; i<rate; i++){
        elements.push(<i className="fas fa-star filled"></i>)
    }
    for(let i=0; i<5-rate; i++){
        elements.push(<i className="fas fa-star"></i>)
    }
    return(<>{elements}</>)
}

export default function ProductDetail(){
    const {id} = useParams()
    const dispatch = useDispatch()
    const details = useSelector(state => state.product.detail)

    useEffect(() => {
        dispatch(getAllProductDetailsThunk(id))
    }, [id])
    
    return(<>
    <ImageContainer>
        <img src={details.image}/>
    </ImageContainer>
    <DetailContainer>
        <div>
            <Link to={`/products`} className="back-link">Back to Product List</Link>
        </div>
        <div className="detail">
            <h1>{details.title}</h1>
            <div className="price">$ {details.price}</div>
            <div className="rate">
                <div>
                    {iterate(details.rate)}
                </div>
            </div>
            <div className="count">
                <span>Total SOLD</span>
                <span>{details.count} Unit(s)</span>
            </div>
            <div className="category">
                <span>CATEGORY</span>
                <span>{details.category}</span>
            </div>
            <div className="description">
                <h3>DESCRIPTION</h3>
                <p>
                    {details.description}
                </p>
            </div>
        </div>
    </DetailContainer>
    </>)
}