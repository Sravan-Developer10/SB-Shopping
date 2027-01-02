/** @format */

import { useEffect, useState } from "react";
import type { JSX } from "react/jsx-runtime";
import Navbar from "../components/Navbar";

import "./MobilePage.css";
import { Link } from "react-router-dom";

// import "../components/Products.css";

type bookPageType = {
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

const BookPage = (): JSX.Element => {
  const [bookPage, setBookPage] = useState<bookPageType[]>([]);
  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/bookData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setBookPage(result);
      });
  }, []);
  return (
    <>
      <Navbar />
      <div className='mobile-page-container'>
        {bookPage.map((item: bookPageType) => {
          return (
            <div key={item.id} className='mobile-single'>
              <Link to={`/booksingle/${item.id}`}>
                <img src={`/${item.image}`} alt={item.model} width={220} />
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
export default BookPage;
