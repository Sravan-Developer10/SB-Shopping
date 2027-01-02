/** @format */

import { useEffect, useState } from "react";
import type { JSX } from "react/jsx-runtime";
import Navbar from "../components/Navbar";

import "./MobilePage.css";
import { Link } from "react-router-dom";

// import "../components/Products.css";

type womenPageType = {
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

const WomenPage = (): JSX.Element => {
  const [womenPage, setWomenPage] = useState<womenPageType[]>([]);
  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/womenData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setWomenPage(result);
      });
  }, []);
  return (
    <>
      <Navbar />
      <div className='mobile-page-container'>
        {womenPage.map((item: womenPageType) => {
          return (
            <div key={item.id} className='mobile-single'>
              <Link to={`/womensingle/${item.id}`}>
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
export default WomenPage;
