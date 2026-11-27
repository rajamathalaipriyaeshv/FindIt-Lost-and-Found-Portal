import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Browse from './pages/browse'
import Dash from './pages/dash'
import Detailnclaim from './pages/detailnclaim'
import Home from './pages/home'
import Login from './pages/login'
import Report from './pages/report'
import Register from './pages/register'
import Admin from './pages/admin/adminlayout'
import Admindash from './pages/admin/dash'
import Userdetails from './pages/admin/userdetails'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/browse" element={<Browse/>}/>
          <Route path="/dash" element={<Dash/>}/>
          <Route path="/detailnclaim" element={<Detailnclaim/>}/>
          <Route path="/home" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/report" element={<Report/>}/>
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
