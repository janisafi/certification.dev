import React from "react";

import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import Joinus from "./Components/Joinus/Joinus";
import Research from "./Components/Research/Research";
import Available from "./Components/Available/Available";
import Certifacation from "./Components/Certifacation/Certifacation";
import SelectionGrid from "./Components/Bigbuttons/Bigbuttton";
import Made from "./Components/MadeCertification/Made";
import Looking from "./Components/LookingForCertified/Looking";
import Introduction from "./Components/IntroducingCertificates/Introduction";
import Footer from "./Components/Footer/Footer";
function App() {
  return (
    <div className="App font-sans">
      <Navbar />

      <Hero />

      <Joinus />

      <Research />

      <Available />

      <Certifacation />

      <SelectionGrid />

      <Made />

      <Looking />

      <Introduction />

      <Footer />
    </div>
  );
}

export default App;
