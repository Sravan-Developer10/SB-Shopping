/** @format */

import { useEffect, useState, type JSX } from "react";

import "./Products.css";

type watchType = {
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

const Watch = (): JSX.Element => {
  const [watch, setWatch] = useState<watchType[]>([]);

  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/watchData")
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setWatch(result);
      });
  }, []);

  console.log(watch);

  const firstFiveImages = watch.slice(0, 5);

  return (
    <>
      <div className='mobile-container'>
        {firstFiveImages.map((item) => {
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
export default Watch;
