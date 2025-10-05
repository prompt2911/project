import React from 'react'
import reactDom from 'react-dom/client'
import App from './App'
import About from './components/About'
import Product from './components/product'
import Contact from './components/Contact'

const root = reactDom.createRoot(document.getElementById('joy'))

root.render(
    <>
    <App/>
    <About/>
    <Product/>
    <Contact/>

    </>
    
)