import Header from "./Components/Header/Header";
import Content from "./Components/mainPageContent/Content";
import './App.css';
import { Routes, Route } from 'react-router-dom';
import Footer from "./Components/Footer/Footer";
import BuyPage from "./Pages/buyPage/BuyPage";
import About from "./Pages/aboutPage/About";
import Help from "./Pages/helpPage/Help";
import MissingPage from "./Pages/missingPage/MissingPage";
import ScrollToTop from "./ScrollToTop";
import { useEffect, useState } from "react";
import Login from "./Components/LogInSignIn/Login"
import Signup from "./Components/LogInSignIn/Signup"
import OrderPage from "./Pages/orderPage/OrderPage";
import axios from "axios";
import MobilePage from "./Pages/mobilePage/MobilePage.js";
function App() {

  const [individualData,setIndividualData] = useState({})
  const handleVisit=(mobile) => {     
    setIndividualData(mobile)      
  }
  const [loginStatus, setLoginStatus] = useState("false")
  const handleLogAndSign = async () => {
  try {
    const res = await axios.post(
      "https://jamermobiles-backend.onrender.com/api/me",
      {},
      { withCredentials: true }
    );
    console.log(res.data + "app.js");
    
    setLoginStatus(res.data === true ? "true" : "false");
  } catch (err) {
    console.error(err);
    setLoginStatus("false");
  }
};

useEffect(() => {
  handleLogAndSign();
}, []);
  return (
    <div className="App">
      <Header loginStatus = {loginStatus} />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Content />}/>

        <Route path="/login">
          <Route index element={<Login handleLogAndSign = {handleLogAndSign} loginStatus = {loginStatus} />}/>
          <Route path="orderPage/:id" element={<OrderPage individualData={individualData} loginStatus = {loginStatus}/>}/>
        </Route>
        <Route path="/signup">
          <Route index  element={<Signup handleLogAndSign = {handleLogAndSign} loginStatus = {loginStatus} />}/>
          <Route path="orderPage/:id" element={<OrderPage individualData={individualData} loginStatus = {loginStatus}/>}/>
        </Route>
        {/* <Route path="/login" element={<Login handleLogAndSign = {handleLogAndSign} loginStatus = {loginStatus} />}/>
        <Route path="/signup" element={<Signup handleLogAndSign = {handleLogAndSign} loginStatus = {loginStatus} />}/> */}
        <Route path="/brand/:brandName">
          <Route index element={<MobilePage handleVisit={handleVisit} />}/>
          <Route path="BuyPage/:id" element={<BuyPage individualData={individualData} />}/>
        </Route>
        <Route path="orderPage/:id" element={<OrderPage individualData={individualData} loginStatus = {loginStatus}/>}/>
        <Route path="/about" element={<About />}/>
        <Route path="/help" element={<Help />}/>
        <Route path="*" element={<MissingPage />}/> 
      </Routes> 
      <Footer />
    </div>
  );
}

export default App;




/*  const getTargetedElement=(e)=>{
      return e.target.parentElement.parentElement
    }
    const getImageOfMobile=(targetElement)=>{
      return targetElement.querySelector('img').src
    }
    const getNameOfMobile=(targetElement)=>{
      return targetElement.querySelector('figcaption .nameOfMobile').textContent
    }
    const getRamRomOfMobile=(targetElement)=>{
      return targetElement.querySelector('figcaption .mobileRamRom').textContent
    }
    const getResolutionOfMobile=(targetElement)=>{
      return targetElement.querySelector('figcaption .mobileResolution').textContent
    }
    const getCameraOfMobile=(targetElement)=>{
      return targetElement.querySelector('figcaption .mobileCamera').textContent
    }
    const getBatteryOfMobile=(targetElement)=>{
      return targetElement.querySelector('figcaption .mobileBattery').textContent
    }
    const getOsOfMobile=(targetElement)=>{
      return targetElement.querySelector('figcaption .mobileOs').textContent
    }
    const getPriceOfMobile=(targetElement)=>{
      return targetElement.querySelector('h2.price').textContent
    }
    const targetElement = getTargetedElement(e)
    const image = getImageOfMobile(targetElement)
    const mobileName = getNameOfMobile(targetElement)
    const mobileRamRom = getRamRomOfMobile(targetElement) 
    const mobileResolution = getResolutionOfMobile(targetElement)
    const mobileCamera = getCameraOfMobile(targetElement)
    const mobileBattery = getBatteryOfMobile(targetElement)
    const mobileOs = getOsOfMobile(targetElement)
    const mobilePrice = getPriceOfMobile(targetElement)
    const mobile={
      mobileImage:image,
      mobileName:mobileName,
      mobileRamRom:mobileRamRom,
      mobileResolution:mobileResolution,
      mobileCamera:mobileCamera,
      mobileBattery:mobileBattery,
      mobileOs:mobileOs,
      mobilePrice:mobilePrice
    }; /* localStorage.setItem("mySessionStorage",JSON.stringify(mobile)) */ 
    /* 
            <Route path="/vivopage">
          <Route index element={<VivoPage handleVisit={handleVisit} />}/>
          <Route path="BuyPage" element={<BuyPage individualData={individualData} />}/>
        </Route>
        <Route path="/samsung">
          <Route index element={<Samsung handleVisit={handleVisit} />}/>
          <Route path="BuyPage" element={<BuyPage individualData={individualData} />}/>
        </Route>
        <Route path="/realme">
          <Route index element={<Realme handleVisit={handleVisit} />}/>
          <Route path="BuyPage" element={<BuyPage individualData={individualData} />}/>
        </Route>
        <Route path="/poco">
          <Route index element={<Poco handleVisit={handleVisit} />}/>
          <Route path="BuyPage" element={<BuyPage individualData={individualData} />}/>
        </Route>
        <Route path="/apple">
          <Route index element={<Apple handleVisit={handleVisit} />}/>
          <Route path="BuyPage" element={<BuyPage individualData={individualData} />}/>
        </Route>
        <Route path="/onePlus">
          <Route index element={<OnePlus handleVisit={handleVisit}/>}/>
          <Route path="BuyPage" element={<BuyPage individualData={individualData} />}/>
        </Route>
    */