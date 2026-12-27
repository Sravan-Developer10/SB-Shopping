/** @format */
import "./Navbar.css";
const Navbar = () => {
  return (
    <>
      <div className='nav-section'>
        <div className='logo'>SB-Shop</div>
        <div className='nav-input'>
          <input type='text' name='' id='' />
        </div>
        <div className='user-details'>
          <div className='user-account'>Signin</div>
          <div className='user-cart'>Cart</div>
        </div>
      </div>
    </>
  );
};
export default Navbar;
