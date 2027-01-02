/** @format */

/** @format */

import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { JSX } from "react/jsx-runtime";

type computerSingleType = {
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

const ComputerSinglePage = (): JSX.Element => {
  const [computerSingle, setWatchSingle] = useState<computerSingleType[]>([]);

  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/computerData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setWatchSingle(result);
      });
  }, []);
  const { id } = useParams();

  const products = computerSingle.find((item: computerSingleType) => {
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
export default ComputerSinglePage;
