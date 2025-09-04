import React from 'react'
import './app.css'
import { Routes,Route } from 'react-router-dom'

import MobileSingle from './Store/singles/MobileSingle'
import UserCart from './Store/UserCart'
import AcSingle from './Store/singles/AcSingle'
import ComputerSingle from './Store/singles/ComputerSingle'
import FurnitureSingle from './Store/singles/FurnitureSingle'
import KitchenSingle from './Store/singles/KitchenSingle'
import MenSingle from './Store/singles/MenSingle'
import WatchSingle from './Store/singles/WatchSingle'
import WomanSingle from './Store/singles/WomanSingle'
import FridgeSingle from './Store/singles/FridgeSingle'
import ComputerPage from './Store/pages/ComputerPage'

import LandingPage from './Store/pages/LandingPage'
import MobilePage from './Store/pages/MobilePage'
const App = () => {
  return (
    <div >
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
      <Route path='/mobiles' element={<MobilePage/>}/>
      <Route path='/computers' element={<ComputerPage/>}/>
      <Route path='/watch' element={<WatchPage/>}/>
      <Route path='/men' element={<MenPage/>}/>
      <Route path='/woman' element={<WomanPage/>}/>
      
      <Route path='/furniture' element={<FurniturePage/>}/>
      <Route path='/fridge' element={<FridgePage/>}/>
      
      <Route path='/kitchen' element={<KitchenPage/>}/>
      <Route path='/ac' element={<AcPage/>}/>
      


      <Route path='/mobiles/:id' element={<MobileSingle/>}/>
      <Route path='/cart' element={<UserCart/>}/>
      <Route path='/ac/:id' element = {<AcSingle/>} />
      <Route path='/computers/:id' element = {<ComputerSingle />} />
      <Route path='/furniture/:id' element = {<FurnitureSingle />} />
      <Route path='/kitchen/:id' element = {<KitchenSingle/>} />
      <Route path='/men/:id' element = {<MenSingle/>} />
      <Route path='/watch/:id' element = {<WatchSingle/>} />
      <Route path='/woman/:id' element = {<WomanSingle/>} />
      <Route path='/fridge/:id' element = {<FridgeSingle/>} />
      </Routes>
    </div>
  )
}

export default App