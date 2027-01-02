/** @format */

import { useEffect, useState } from "react";
import type { JSX } from "react/jsx-runtime";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

type acPageType = {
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

const AcPage = (): JSX.Element => {
  const [acPage, setAcPage] = useState<acPageType[]>([]);
  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/acData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setAcPage(result);
      });
  }, []);

  return (
    <>
      <Navbar />
      <div className='mobile-page-container'>
        {acPage.map((item: acPageType) => {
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
};
export default AcPage;
