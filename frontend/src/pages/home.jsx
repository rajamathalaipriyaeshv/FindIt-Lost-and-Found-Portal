import { useLocation } from "react-router-dom"
import Nav from "../components/nav"
import { useEffect, useState } from "react";

function Home(){
    const location = useLocation();
    const[userdata, setUserdata] = useState("")

    useEffect(()=>{
        setUserdata(location.state)
    })

    return(
        <>
            <Nav/>
            <div>{userdata ? (<h1 className="text-blue-600 font-medium text-xl mt-2 ml-2">Welcome back!, {userdata.name}</h1>):(<h1 className="text-blue-600 font-medium text-xl mt-2 ml-2">Please Login</h1>)}</div>
        </>
    )
}

export default Home