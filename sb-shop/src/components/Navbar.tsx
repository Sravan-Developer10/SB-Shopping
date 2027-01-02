/** @format */
import { Link } from "react-router-dom";
import "./Navbar.css";
import { useEffect, useRef, useState } from "react";

type wholeType = {
  brand: string;
  category: string;
  description: string;
  id: number;
  image: string;
  model: string;
  price: string;
  product: string;
  type: string;
};

const Navbar = () => {
  const [value, setValue] = useState<null | string>(null);

  // const [data, setData] = useState<wholeType[]>([]);

  const refData = useRef<HTMLInputElement>();

  const inputChange = () => {
    console.log(refData.current.value);
    setValue(refData.current.value);
  };

  // useEffect(()=>{
  //   fetch("")
  // })

  return (
    <>
      <div className='nav-section'>
        <Link to='/'>
          <div className='logo'>SB-Shop</div>
        </Link>
        <div className='nav-input'>
          <input
            type='text'
            name=''
            id=''
            ref={refData}
            onInput={inputChange}
          />
          <span>{value}</span>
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
