import { Link } from "react-router-dom";

function Nav() {
  return (
    <nav className="bg-white shadow-md px-6 py-3 sticky top-0">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex flex-col">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            FindIt
          </Link>
          {/*<p className="text-blue-600 font-medium">Kedaikirathu kedaikama irukathu, kedaikama irukurathu kedaikathu</p>*/}
        </div>

        <div className="flex items-center gap-6">
          <Link to="/home" className="text-gray-700 hover:text-blue-600">Home</Link>
          <Link to="/dash" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
          <Link to="/browse" className="text-gray-700 hover:text-blue-600">Browse Items</Link>
          <Link to="/report" className="text-gray-700 hover:text-blue-600">Report</Link>
          <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Login</Link>
        </div>
      </div>
    </nav>
  );
}

export default Nav;
