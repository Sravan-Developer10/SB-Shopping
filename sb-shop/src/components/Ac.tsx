/** @format */

import { useEffect, useState } from "react";
import type { JSX } from "react/jsx-runtime";

import "./Products.css";
import { Link } from "react-router-dom";

type acType = {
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

function Ac(): JSX.Element {
  const [ac, setAc] = useState<acType[]>([]);
  console.log(ac);
  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/acData", {
      method: "GET",
      headers: { "content-body": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setAc(result);
        console.log(result);
      });
  }, []);
  const firstFiveAc = ac.slice(0, 5);
  return (
    <>
      <div className='mobile-container'>
        {firstFiveAc.map((item: acType) => {
          return (
            <div key={item.id} className='mobile-single'>
              <Link to={`/acsingle/${item.id}`}>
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
}
export default Ac;
