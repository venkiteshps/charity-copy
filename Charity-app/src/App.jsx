
import { Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import { useEffect, useState } from 'react'
import Auth from './Pages/Auth'
import Home from './Users/Pages/Home'
import Listing from './Users/Pages/Listing'
import Contact from './Users/Pages/Contact'
import Donations from './Users/Pages/Donations'
import Header from './Users/Components/Header'
import Preloader from './Components/Preloader'
import Footer from './Components/Footer'
import Profile from './Users/Pages/Profile'
import Leaderboard from './Users/Pages/Leaderboard'
import AdminHome from './Admin/Pages/AdminHome'

function App() {

  const [loader,setLoader]=useState(true)
    const location = useLocation()   


   useEffect(() => {
  setTimeout(() => {
    setLoader(false)
  }, 2000)
}, [])

  return (
    <>
        {location.pathname !== '/login' && location.pathname !== '/register' && location.pathname !== '/admin/home' 
        && location.pathname !== '/admin/profile' && <Header/>}

<Routes>
  <Route path='/login' element={<Auth/>}/>
  <Route path='/' element={loader?<Preloader/>:<Home/>}/>
  <Route path='/listing' element={<Listing/>}/>
  <Route path='/contact' element={<Contact/>}/>
  <Route path='/leaderboard' element={<Leaderboard/>}/>
  <Route path='/register' element={<Auth register/>}/>

{/* logined componnets */}
  <Route path='/profile' element={<Profile/>}/>
  <Route path='/donate' element={<Donations/>}/>

  {/* Admin */}
  <Route path='/admin/home' element={<AdminHome/>}/>
  {/* <Route path='/admin/profile' element={<AdminProfile/>}/> */}

</Routes>
{location.pathname !== '/login' && location.pathname !== '/register' && location.pathname !== '/admin/home'&&<Footer/>}
    </>
  )
}

export default App
