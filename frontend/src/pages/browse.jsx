import { Link, Outlet } from "react-router-dom"
import Nav from "../components/nav"

function Browse(){
    return(
        <>
            <Nav/>
            <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold text-center mb-6">Browse</h1>

            <div className="flex justify-center gap-4 mb-8">
            <Link to="browsefound" className="bg-green-500 text-white px-6 py-3 rounded-lg">Browse Founds</Link>
            <Link to="browselost" className="bg-red-500 text-white px-6 py-3 rounded-lg">Browse Losts</Link>
            </div>

            <Outlet />

            </div>
        </>
    )
}

export default Browse