/** @format */

import { useEffect, useState } from "react";
import type { JSX } from "react/jsx-runtime";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

type tvPageType = {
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

const TvPage = (): JSX.Element => {
  const [tvPage, setTvPage] = useState<tvPageType[]>([]);
  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/tvData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setTvPage(result);
      });
  }, []);

  return (
    <>
      <Navbar />
      <div className='mobile-page-container'>
        {tvPage.map((item: tvPageType) => {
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
export default TvPage;
