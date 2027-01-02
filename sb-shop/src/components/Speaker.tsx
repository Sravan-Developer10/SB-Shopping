/** @format */

import { useEffect, useState } from "react";
import type { JSX } from "react/jsx-runtime";

import "./Products.css";
import { Link } from "react-router-dom";

type speakerType = {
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

const Speaker = (): JSX.Element => {
  const [speaker, setSpeaker] = useState<speakerType[]>([]);

  useEffect(() => {
    fetch("https://sb-shopping.onrender.com/speakerData", {
      method: "GET",
      headers: { "content-type": "application/json" },
    })
      .then((resp) => {
        return resp.json();
      })
      .then((result) => {
        setSpeaker(result);
        console.log("Speaker Data : ", result);
      });
  }, []);

  const firstFiveSpeaker = speaker.slice(0, 5);
  return (
    <>
      <div className='mobile-container'>
        {firstFiveSpeaker.map((item: speakerType) => {
          return (
            <div key={item.id} className='mobile-single'>
              <Link to={`/speakersingle/${item.id}`}>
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

export default Speaker;
