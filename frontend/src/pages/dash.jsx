import { useLocation } from "react-router-dom"
import Nav from "../components/nav"

function Dash(){

    const location = useLocation();
    

    return(
        <>
            <Nav/>
        </>
    )
}

export default Dash