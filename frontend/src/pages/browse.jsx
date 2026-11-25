import { BrowserRouter, Route } from "react-router-dom"
import Nav from "../components/nav"

function Browse(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/nav" element={<Nav/>}/>
            </Routes>
        </BrowserRouter>
    )
}

export default Browse