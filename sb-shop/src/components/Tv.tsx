/** @format */

import { useEffect, useState } from "react";
import type { JSX } from "react/jsx-runtime";

import "./Products.css";
import { Link } from "react-router-dom";

type tvType = {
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

const Tv = (): JSX.Element => {
  const [tv, setTv] = useState<tvType[]>([]);
  console.log("Intial tv : ", tv);

  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/tvData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setTv(result);
        console.log("Tv Data : ", result);
      });
  }, []);
  const firstFiveTv = tv.slice(0, 5);
  return (
    <>
      <div className='mobile-container'>
        {firstFiveTv.map((item: tvType) => {
          return (
            <div key={item.id} className='mobile-single'>
              <Link to={`/tvsingle/${item.id}`}>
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

export default Tv;
