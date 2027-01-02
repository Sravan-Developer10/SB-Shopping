/** @format */

import { useEffect, useState } from "react";

import "./Products.css";
import { Link } from "react-router-dom";

type computerType = {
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

const Computer = () => {
  const [computer, setComputer] = useState<computerType[]>([]);

  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/computerData")
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setComputer(result);
      });
  }, []);
  const firstFiveComputerImages = computer.slice(0, 5);

  return (
    <>
      <div className='mobile-container'>
        {firstFiveComputerImages.map((item) => {
          return (
            <div key={item.id} className='mobile-single'>
              <Link to={`/computerssingle/${item.id}`}>
                <img src={item.image} alt={item.model} width={220} />
              </Link>
              <h3>{item.product}</h3>
              <h4>{item.model}</h4>
              <h4>{item.price}</h4>
            </div>
          );
        })}
      </div>
    </>
  );
};
export default Computer;
