/** @format */

// import Products from "./components/Products";

import "./App.css";
import { Route, Routes } from "react-router-dom";
import LandingPage from "./LandingPage";

import MobilePage from "./Pages/MobilePage";
import WatchPage from "./Pages/WatchPage";
import MobileSinglePage from "./Singles/MobileSinglePage";
import ComputerPage from "./Pages/ComputerPage";
import MenPage from "./Pages/MenPage";
import WomenPage from "./Pages/WomenPage";
import BookPage from "./Pages/BookPage";
import FurniturePage from "./Pages/FurniturePage";
import KitchenPage from "./Pages/KitchenPage";
import FridgePage from "./Pages/FridgePage";
import SpeakerPage from "./Pages/SpeakerPage";
import AcPage from "./Pages/AcPage";
import TvPage from "./Pages/TvPage";
import WatcheSinglePage from "./Singles/WatcheSinglePage";
import ComputerSinglePage from "./Singles/ComputerSinglePage";
import MenSinglePage from "./Singles/MenSinglePage";

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<LandingPage />} />
        <Route path='/mobiles' element={<MobilePage />} />
        <Route path='/watches' element={<WatchPage />} />
        <Route path='/computers' element={<ComputerPage />} />
        <Route path='/menwear' element={<MenPage />} />
        <Route path='/womenwear' element={<WomenPage />} />
        <Route path='/books' element={<BookPage />} />
        <Route path='/furnitures' element={<FurniturePage />} />
        <Route path='/kitchens' element={<KitchenPage />} />
        <Route path='/fridges' element={<FridgePage />} />
        <Route path='/speakers' element={<SpeakerPage />} />
        <Route path='/ac' element={<AcPage />} />
        <Route path="/tv's" element={<TvPage />} />

        <Route path='/mobilesingle/:id' element={<MobileSinglePage />} />
        <Route path='/watchessingle/:id' element={<WatcheSinglePage />} />
        <Route path='/computerssingle/:id' element={<ComputerSinglePage />} />
        <Route path='/menwearsingle/:id' element={<MenSinglePage />} />
        <Route path='/mobilesingle/:id' element={<MobileSinglePage />} />
        <Route path='/mobilesingle/:id' element={<MobileSinglePage />} />
        <Route path='/mobilesingle/:id' element={<MobileSinglePage />} />
        <Route path='/mobilesingle/:id' element={<MobileSinglePage />} />
        <Route path='/mobilesingle/:id' element={<MobileSinglePage />} />
        <Route path='/mobilesingle/:id' element={<MobileSinglePage />} />
        <Route path='/mobilesingle/:id' element={<MobileSinglePage />} />
        <Route path='/mobilesingle/:id' element={<MobileSinglePage />} />
      </Routes>
    </>
  );
}
export default App;
