/** @format */

import type { JSX } from "react/jsx-runtime";
import Ac from "./components/Ac.tsx";
import Book from "./components/Book.tsx";
import Computer from "./components/Computer.tsx";
import Fridge from "./components/Fridge.tsx";
import Furniture from "./components/Furniture.tsx";
import Kitchen from "./components/Kitchen.tsx";
import Men from "./components/Men.tsx";
import Mobile from "./components/Mobile.tsx";
import Speaker from "./components/Speaker.tsx";
import Tv from "./components/Tv.tsx";
import Watch from "./components/Watches.tsx";
import Women from "./components/Women.tsx";
import Navbar from "./components/Navbar.tsx";

const LandingPage = (): JSX.Element => {
  return (
    <>
      <div>
        <Navbar />
        <Mobile />
        <Computer />
        <Watch />
        <Men />
        <Women />
        <Ac />
        <Speaker />
        <Tv />
        <Kitchen />
        <Furniture />
        <Fridge />
        <Book />
      </div>
    </>
  );
};
export default LandingPage;
