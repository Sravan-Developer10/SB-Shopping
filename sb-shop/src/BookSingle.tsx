/** @format */

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { JSX } from "react/jsx-runtime";

type bookSingleType = {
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

const BookSinglePage = (): JSX.Element => {
  const [bookSingle, setBookSingle] = useState<bookSingleType[]>([]);

  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/bookData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setBookSingle(result);
      });
  }, []);
  const { id } = useParams();

  const products = bookSingle.find((item: bookSingleType) => {
    return item.id === Number(id);
  });
  return (
    <>
      <div>
        <img src={products?.image} alt={products?.model} />
        <div>{products?.category}</div>
        <div>{products?.brand}</div>
        <div>{products?.price}</div>
        <div>{products?.product}</div>
        <div>{products?.description}</div>
      </div>
    </>
  );
};
export default BookSinglePage;
