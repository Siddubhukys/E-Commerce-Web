import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { use } from 'react'
const Navbar = () => {
  const {cartItems}=useCart();
  return (
   <>
   <div className="navSection">
    <div className="title">
      <h2>E-MART</h2>
    </div>
    <div className="search">
      <input type="text" placeholder='Search...' />
    </div>
    <div className="user">
      <div className="user-detail">
        SIGNIN/SIGNUP
      </div>
     <Link to='/cart'>
     <div className="cart">
      cart
      <span>
        {cartItems.length}
      </span>
     </div>
     </Link>
    </div>
   </div>
   <div className="subMenu">
    <ul>
      <Link to='/mobiles'>
      <li>Mobiles</li>
      </Link>

      <Link to='/computers'>
      <li>Computers</li>
      </Link>
      <Link to='/watches'>
      <li>Watches</li>
      </Link>
     <Link to='/mens'>
     <li>Men Wear</li>
     </Link>
      
      <Link to='/womans'>
      <li>Woman Wear</li>
      </Link>
      
      <Link to='/books'>
      <li>Books</li>
      </Link>
      <Link to='/furnitures'>
      <li>Furniture</li>
      </Link>
      
      <Link to='/fridges'>
      <li>Fridge</li>
      </Link>
      <Link to='/speakers'>
      <li>Speaker</li>
      </Link>
      
      <Link to='/kitchens'>
      <li>Kitchen</li>
      </Link>
      <Link to='/ac'>
      <li>Ac</li>
      </Link>
      <Link to='/tv'>
      <li>TV's</li>
      </Link>
    </ul>
   </div>
   </>
   
  )
}

export default Navbar