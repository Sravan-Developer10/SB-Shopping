/** @format */

import { useEffect, useState } from "react";
import type { JSX } from "react/jsx-runtime";

import "./Products.css";
import { Link } from "react-router-dom";

type furnitureType = {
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

const Furniture = (): JSX.Element => {
  const [furniture, setFurniture] = useState<furnitureType[]>([]);

  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/furnitureData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        console.log("Furniture Data : ", result);
        setFurniture(result);
      });
  }, []);
  const firstFiveFurniture = furniture.slice(0, 5);
  return (
    <>
      <div className='mobile-container'>
        {firstFiveFurniture.map((item) => {
          return (
            <div key={item.id} className='mobile-single'>
              <Link to={`/furnituresingle/${item.id}`}>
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
export default Furniture;
