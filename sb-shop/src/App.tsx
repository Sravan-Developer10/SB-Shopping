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
import WomenSinglePage from "./Singles/WomenSinglePage";
import BookSinglePage from "./BookSingle";
import FurnitureSinglePage from "./Singles/FurnitureSinglePage";
import KitchenSinglePage from "./Singles/KitchenSinglePage";
import FridgeSinglePage from "./Singles/FridgeSinglePage";
import SpeakerSinglePage from "./Singles/SpeakerSinglePage";
import AcSinglePage from "./Singles/AcSinglePage";
import TvSinglePage from "./Singles/TvSinglePage";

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
        <Route path='/womensingle/:id' element={<WomenSinglePage />} />
        <Route path='booksingle/:id' element={<BookSinglePage />} />
        <Route path='/furnituresingle/:id' element={<FurnitureSinglePage />} />
        <Route path='/kitchensingle/:id' element={<KitchenSinglePage />} />
        <Route path='/fridgesingle/:id' element={<FridgeSinglePage />} />
        <Route path='/speakersingle/:id' element={<SpeakerSinglePage />} />
        <Route path='/acsingle/:id' element={<AcSinglePage />} />
        <Route path='/tvsingle/:id' element={<TvSinglePage />} />
      </Routes>
    </>
  );
}
export default App;
