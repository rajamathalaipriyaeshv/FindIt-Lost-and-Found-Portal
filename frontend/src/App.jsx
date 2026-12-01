import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Register from './pages/register'
import Login from './pages/login'
import Home from './pages/home'
import Browse from './pages/browse'
import Browselost from './pages/browselost'
import Browsefound from './pages/browsefound'
import Dash from './pages/dash'
import Detail from './pages/detail'
import Claim from './pages/claim'
import Report from './pages/report'
import Admin from './pages/admin/adminlayout'
import Admindash from './pages/admin/dash'
import Userdetails from './pages/admin/userdetails'
import Lost from './pages/reportlost'
import Found from './pages/reportfound'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/register" element={<Register/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/home" element={<Home/>}/>
          <Route path="/" element={<Home/>}/>
          <Route path="/browse" element={<Browse/>}>
            <Route path="browselost" element={<Browselost/>}/>
            <Route path="browsefound" element={<Browsefound/>}/>
          </Route>
          <Route path="/dash" element={<Dash/>}/>
          <Route path="/detail" element={<Detail/>}/>
          <Route path="/claim" element={<Claim/>}/>
          <Route path="/report" element={<Report/>}>
            <Route path="reportlost" element={<Lost/>}/>
            <Route path="reportfound" element={<Found/>}/>
          </Route>
          <Route path="/admin" element={<Admin/>}>
            <Route path="admindash" element={<Admindash/>}/>
            <Route path="userdetails" element={<Userdetails/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
