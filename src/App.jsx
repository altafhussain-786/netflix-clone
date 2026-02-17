import React, { useEffect } from 'react'
import Home from './pages/home/Home'
import { Route, Routes, useNavigate } from 'react-router-dom'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import { onAuthStateChanged } from 'firebase/auth/cordova'
import { auth } from './Firebase'
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
 const navigate = useNavigate();
  useEffect(()=>{
    onAuthStateChanged(auth, async (user)=>{
      if(user){
        console.log("Logged In");
        navigate('/');
      }else{
        console.log("Logged Out");
        navigate('/login');
      }
    })
  },[])
  return (
    <div>
      <ToastContainer theme='dark'/>
      <Routes>
        
        <Route path='/' element={<Home/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/Player/:id' element={<Player/>}/>
      </Routes>
      
    </div>
  )
}

export default App
