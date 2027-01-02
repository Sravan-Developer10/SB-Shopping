/** @format */

import { useEffect, useState } from "react";
import type { JSX } from "react/jsx-runtime";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

type furniturePageType = {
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

const FurniturePage = (): JSX.Element => {
  const [furniturePage, setFurniturePage] = useState<furniturePageType[]>([]);
  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/furnitureData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setFurniturePage(result);
      });
  }, []);

  return (
    <>
      <Navbar />
      <div className='mobile-page-container'>
        {furniturePage.map((item: furniturePageType) => {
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
export default FurniturePage;
