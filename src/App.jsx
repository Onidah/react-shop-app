import {Routes,Route} from "react-router-dom"
import Home from "./pages/Home"
import Cart from "./pages/Cart"
import Login from "./pages/Login"
import NotFound from "./pages/NotFound"
import Products from "./pages/Products"
import Register from "./pages/Register"
import Navbar from "./components/Navbar"
function App() {
 

  return (
    <>
     <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar/>
      
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/products" element={<Products/>}/>
        <Route path="/*" element={<NotFound/>}/>
        


      </Routes>
     </div>
    </>
  )
}

export default App
