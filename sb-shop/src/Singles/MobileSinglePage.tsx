/** @format */

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { JSX } from "react/jsx-runtime";

type mobileSingleType = {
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

const MobileSinglePage = (): JSX.Element => {
  const [mobileSingle, setMobileSingle] = useState<mobileSingleType[]>([]);

  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/mobileData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setMobileSingle(result);
        console.log(result);
      });
  }, []);

  console.log(mobileSingle);

  const { id } = useParams();

  console.log(typeof id);
  console.log(id);

  const products = mobileSingle.find((item: mobileSingleType) => {
    return item.id === Number(id);
  });
  console.log("id value url ", id);
  console.log(products);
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
export default MobileSinglePage;
