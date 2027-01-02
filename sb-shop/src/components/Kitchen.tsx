/** @format */

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { JSX } from "react/jsx-runtime";

type kitchenType = {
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

const Kitchen = (): JSX.Element => {
  const [kitchen, setKitchen] = useState<kitchenType[]>([]);
  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/kitchenData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setKitchen(result);
        console.log("Kitchen Data : ", result);
      });
  }, []);
  const kitchenData = kitchen.slice(0, 5);
  return (
    <>
      <div className='mobile-container'>
        {kitchenData.map((item) => {
          return (
            <div key={item.id} className='mobile-single'>
              <Link to={`/kitchensingle/${item.id}`}>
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
export default Kitchen;
