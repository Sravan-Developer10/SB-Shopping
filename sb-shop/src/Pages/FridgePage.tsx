/** @format */

import { useEffect, useState } from "react";
import type { JSX } from "react/jsx-runtime";
import Navbar from "../components/Navbar";

type fridgePageType = {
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

const FridgePage = (): JSX.Element => {
  const [fridgePage, setFridgePage] = useState<fridgePageType[]>([]);
  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/fridgeData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setFridgePage(result);
      });
  }, []);

  return (
    <>
      <Navbar />
      <div className='mobile-page-container'>
        {fridgePage.map((item: fridgePageType) => {
          return (
            <div key={item.id} className='mobile-single'>
              <img src={item.image} alt={item.model} width={220} />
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
export default FridgePage;
