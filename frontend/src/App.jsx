import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Admin from './pages/admin'
import Browse from './pages/browse'
import Dash from './pages/dash'
import Detailnclaim from './pages/detailnclaim'
import Home from './pages/home'
import Login from './pages/login'
import Report from './pages/report'
import Register from './pages/register'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/admin" element={<Admin/>}/>
          <Route path="/browse" element={<Browse/>}/>
          <Route path="/dash" element={<Dash/>}/>
          <Route path="/detailnclaim" element={<Detailnclaim/>}/>
          <Route path="/home" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/report" element={<Report/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
