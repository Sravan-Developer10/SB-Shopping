/** @format */

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import type { JSX } from "react/jsx-runtime";

type fridgeType = {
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

const Book = (): JSX.Element => {
  const [book, setBook] = useState<fridgeType[]>([]);

  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/bookData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setBook(result);
        console.log("Books Data : ", result);
      });
  }, []);

  const firstFiveBook = book.slice(0, 5);
  return (
    <>
      <div className='mobile-container'>
        {firstFiveBook.map((item: fridgeType) => {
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

export default Book;
