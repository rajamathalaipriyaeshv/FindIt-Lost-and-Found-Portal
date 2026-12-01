import { useLocation } from "react-router-dom"
import Nav from "../components/nav"

function Home(){
    const location = useLocation();
    const userdata = location.state;

    return(
        <>
        <div className="min-h-screen bg-linear-to-r from-sky-500 via-blue-500 to-indigo-600">
            
            <Nav/>
            <div>{userdata ? (<h1 className="text-white font-bold text-xl mt-2 ml-2">Welcome back!, {userdata.name}</h1>):(<h1 className="text-white font-bold text-xl mt-2 ml-2">Please Login</h1>)}</div>
            <div className="text-white font-bold w-fit mx-auto mt-10 text-8xl">Find It</div>
            
        </div>
        </>
    )
}

export default Home