import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import{BrowserRouter,Routes,Route}from 'react-router-dom'
import Page5 from './page5.jsx'


createRoot(document.getElementById('root')).render(
    <BrowserRouter basename="frontendproject">
      <Routes>
        <Route path="/" element = {<App/>}></Route>
        <Route path='/page1' element={<Page1/>}></Route>
        <Route path='/page2' element={<Page2/>}></Route>
        <Route path='/page3' element={<Page3/>}></Route>
        <Route path='/page4' element={<Page4/>}></Route>
        <Route path='/page5' element={<Page5/>}></Route>
      </Routes>
    </BrowserRouter>
)