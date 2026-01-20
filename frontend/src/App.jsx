import { useState } from 'react'
import './App.css'
import { useNavigate } from "react-router-dom";
import Navbar from './Components/Navbar/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home/Home'
import Cart from './Pages/Cart/Cart'
import Placeorder from './Pages/Placeorder/Placeorder'
import Footer from './Components/Footer/Footer'
import SignUp from './Components/SignUp/SignUp'
function App() {
  const [isSignedUp, setIsSignedUp] = useState(false);
  const [showLogin,setShowLogin]=useState(false);
  const navigate = useNavigate();

  return (
    <>
    {isSignedUp && <Navbar setShowLogin={setShowLogin} />}

      <Routes>
        <Route path="/" element={<SignUp setIsSignedUp={setIsSignedUp} />} />
        <Route path="/home"  element={isSignedUp ? <Home /> : <navigate to="/" />} />
        <Route path="/cart" element={isSignedUp ? <Cart /> : <navigate to="/" />}/>
        <Route path="/order" element={isSignedUp ? <Placeorder /> : <navigate to="/" />}/>
      </Routes>
      {isSignedUp && <Footer />}
      {showLogin && <SignUp setShowLogin={setShowLogin} />}
    {/* <Routes>
      <Route path='/' element={<SignUp setIsSignedUp={setIsSignedUp} />}/>
    </Routes>
    {showLogin?<SignUp setShowLogin={setShowLogin}/>:<></>}
    {isSignedUp && (
      <>
      <div className='app'>
           <Navbar setShowLogin={setShowLogin}/>
           <Routes>
            <Route path='/home' element={<Home/>}/>
            <Route path='/cart' element={<Cart/>}/>
            <Route path='/order' element={<Placeorder/>}/>
           </Routes>
      </div>
      <Footer/> */}
   </>
  )
}

export default App
