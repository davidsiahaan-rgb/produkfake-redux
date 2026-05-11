import { useDispatch, useSelector } from "react-redux"
import UserRow from "./UserRow"
import { useEffect } from "react"
import { getAllUserThunk } from "../../store/user-slice"
import { Outlet } from "react-router-dom"


export default function UserList(){
    const dispatch = useDispatch()
    const users = useSelector(state => state.user.users)

    useEffect(()=>{
        dispatch(getAllUserThunk())
    },[dispatch])

    function iterate(users){
    const elements = []
        for(let user of users){
            const {id, name:{firstname, lastname}, username, email} = user
            elements.push(<UserRow key={id} id={id} firstname={firstname} lastname={lastname} username={username} email={email}></UserRow>)  
        }
        return(<>{elements}</>)
    }

    return(<>
    <div>
        {iterate(users)}
    </div>
    <div>
        <Outlet></Outlet>
    </div>
    </>)
}