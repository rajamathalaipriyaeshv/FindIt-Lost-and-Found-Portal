import { BrowserRouter, Route } from "react-router-dom"
import Nav from "../components/nav"

function Dash(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/nav" element={<Nav/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default Dash