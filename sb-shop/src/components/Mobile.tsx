/** @format */

import { useEffect, useState, type JSX } from "react";

import "./Products.css";
import { Link } from "react-router-dom";

type mobileDataType = {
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

const Mobile = (): JSX.Element => {
  const [data, setData] = useState<mobileDataType[]>([]);

  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/mobileData")
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setData(result);
      });
  }, []);

  const firstFiveImages = data.slice(0, 5);

  console.log(data);
  return (
    <>
      <div className='mobile-container'>
        {firstFiveImages.map((item) => {
          console.log(item.image);

          return (
            <div key={item.id} className='mobile-single'>
              <Link to={`/mobileSingle/${item.id}`}>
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
export default Mobile;
