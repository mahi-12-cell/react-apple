import React from "react";
import "./assets/css/bootstrap.css";
import "./assets/css/styles.css";
import Header from "./components/Header/Header.jsx";
import Alertfirst from "./components/Alertfirst/Alertfirst.jsx";
import Sectiona from "./components/Sectiona.jsx";
import PartTwo from "./components/PartTwo/PartTwo.jsx";
import PartThree from "./components/PartThree/PartThree.jsx";
import PartFour from "./components/PartFour/PartFour.jsx";
import PartFive from "./components/PartFive/PartFive.jsx";
import PartSix from "./components/PartSix/PartSix.jsx";
import YoutubeVideos from "./components/YoutubeVideos.jsx";
import Footer from "./components/Footer/Footer.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Iphone from "./components/Iphone.jsx";
import SingleAppleProduct from "./components/Sectiona/SingleAppleProduct.jsx";

function App() {
  return (
    <Router>
      <Header />
      <Alertfirst />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Sectiona />
              <PartTwo />
              <PartThree />
              <PartFour />
              <PartFive />
              <PartSix />
            </>
          }
        />

        <Route path="/iphone" element={<Iphone />} />
          <Route path="/iphone/:id" element={<SingleAppleProduct />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
