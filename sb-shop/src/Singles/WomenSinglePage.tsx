/** @format */

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { JSX } from "react/jsx-runtime";

type womenSingleType = {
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

const WomenSinglePage = (): JSX.Element => {
  const [womenSingle, setWomenSingle] = useState<womenSingleType[]>([]);

  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/womenData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setWomenSingle(result);
      });
  }, []);
  const { id } = useParams();

  const products = womenSingle.find((item: womenSingleType) => {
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
export default WomenSinglePage;
