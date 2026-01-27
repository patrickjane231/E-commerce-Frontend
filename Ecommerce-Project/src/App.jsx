import { useState } from 'react'
import './App.css'
import { HomePage } from './pages/HomePage'
import { Routes, Route } from 'react-router'
import { CheckoutPage } from './pages/CheckoutPage'
import { Orders } from './pages/Orders'
import {TrackingPage} from './pages/TrackingPage.jsx'

/* Routing => helps to create multiple pages using 1 html file 
changes in the files will relfect in all pages(Aka SPA (single page application))
download react-router (package) */

//Routes componemt tells react all the pages that are in our webiste
//To add a page we use another component called Route, Route is basically a page,
//  it basically adds a page to our website
//path tells url path of the page(for Homepage url path is empty so '/')
// element=> tells react which component or element to dispaly
// index= path="/"
function App() {


  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      <Route path="orders" element={<Orders />} />
      <Route path="tracking" element={<TrackingPage />}></Route>
    </Routes>
  )
}

export default App
