import ReactDOM from "react-dom"
import ModalDialog from "../ui-element/ModalDialog"
import BaseButton from "../ui-element/BaseButton"
import { Link, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { getUserContactThunk } from "../../store/user-slice"

export default function UserContact(){
    const {id} = useParams()
    const dispatch = useDispatch()
    const contact = useSelector(state => state.user.contact)

    useEffect(() => {
        dispatch(getUserContactThunk(id))
    }, [id])

    console.log(contact);

    return ReactDOM.createPortal(<>
    <ModalDialog>
        <header>
                <h2>{contact.firstname} {contact.lastname}</h2>
                <BaseButton as={Link} to={'/users'}>Close</BaseButton>
            </header>
            <table>
                <thead>
                    <tr>
                        <td> Phone </td>
                        <td>{contact.phone}</td>
                    </tr>
                    <tr>
                        <td>Email</td>
                        <td>{contact.email}</td>
                    </tr>
                </thead>
            </table>
            <fieldset>
                <legend>Address</legend>
                <table>
                    <tbody>
                        <tr>
                            <td>City</td>
                            <td>{contact.city}</td>
                        </tr>
                        <tr>
                            <td>Street</td>
                            <td>{contact.number} {contact.street}</td>
                        </tr>
                        <tr>
                            <td>Zipcode</td>
                            <td>{contact.zipcode}</td>
                        </tr>
                        <tr>
                            <td>Geolocation</td>
                            <td>{contact.lat}, {contact.long}</td>
                        </tr>
                    </tbody>
                </table>
            </fieldset>
    </ModalDialog>
    </>, document.getElementById("modal-root"))
}