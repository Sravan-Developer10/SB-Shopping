/** @format */
import { Link } from "react-router-dom";
import "./Navbar.css";
const Navbar = () => {
  return (
    <>
      <div className='nav-section'>
        <Link to='/'>
          <div className='logo'>SB-Shop</div>
        </Link>
        <div className='nav-input'>
          <input type='text' name='' id='' />
        </div>
        <div className='user-details'>
          <div className='user-account'>Signin</div>
          <div className='user-cart'>Cart</div>
        </div>
      </div>
      <div className='nav-bar'>
        <ol>
          <Link to='/mobiles'>
            <li>Mobiles</li>
          </Link>
          <Link to='/watches'>
            <li>Watches</li>
          </Link>
          <Link to='/computers'>
            <li>Computers</li>
          </Link>
          <Link to='/menwear'>
            <li>Mens Wear</li>
          </Link>
          <Link to='/womenwear'>
            <li>Womens Wear</li>
          </Link>
          <Link to='/books'>
            <li>Books</li>
          </Link>
          <Link to='/furnitures'>
            <li>Furniture</li>
          </Link>
          <Link to='/kitchens'>
            <li>Kitchen</li>
          </Link>
          <Link to='/fridges'>
            <li>Fridge</li>
          </Link>
          <Link to='/speakers'>
            <li>Speakers</li>
          </Link>
          <Link to='/ac'>
            <li>AC</li>
          </Link>
          <Link to="/tv's">
            <li>TV's</li>
          </Link>
        </ol>
      </div>
    </>
  );
};
export default Navbar;
