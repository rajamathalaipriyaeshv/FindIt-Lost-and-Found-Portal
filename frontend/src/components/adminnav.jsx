import { Link } from "react-router-dom"

function Adminnav(){
    return(
        <>
            <nav className="bg-white shadow-md px-6 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="text-2xl font-bold text-blue-600">
                        FindIt
                    </div> 
                    <div className="flex items-center gap-6">
                        <Link to="admindash" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
                        <Link to="userdetails" className="text-gray-700 hover:text-blue-600">User Detail</Link>
                    </div>
                </div>
            </nav>
        </>
    )
}

export default Adminnav