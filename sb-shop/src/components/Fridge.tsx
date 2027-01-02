/** @format */

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { JSX } from "react/jsx-runtime";

type fridgeType = {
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

const Fridge = (): JSX.Element => {
  const [fridge, setFridge] = useState<fridgeType[]>([]);

  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/fridgeData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setFridge(result);
        console.log("Fridge Data : ", result);
      });
  }, []);
  const firstFiveFridge = fridge.slice(0, 5);

  return (
    <>
      <div className='mobile-container'>
        {firstFiveFridge.map((item: fridgeType) => {
          return (
            <div key={item.id} className='mobile-single'>
              <Link to={`/fridgesingle/${item.id}`}>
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

export default Fridge;
