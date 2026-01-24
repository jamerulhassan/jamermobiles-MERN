import React from 'react'
import './buyPage.css'
import { FaChevronDown} from 'react-icons/fa6'
import { useState,useEffect,useRef } from 'react'
import Disclimer from '../../Components/buyPageComponents/Disclimer'
import Notice from '../../Components/buyPageComponents/Notice'
import Offers from '../../Components/buyPageComponents/Offers'
import { Link, useParams } from 'react-router-dom'
import axios from 'axios'

const BuyPage = () => {
  const [mobile, setMobile] = useState([])
  const {id} = useParams()
  const API_URL = `https://jamermobiles-backend.onrender.com/api/mobile/${id}`;
  useEffect(()=>{
      const fetchData = async () =>{
        try {
          const response = await axios.get(API_URL, {withCredentials : true})
          const datas = response.data          
          setMobile(datas.mobile[0])
        } catch (err) {
          console.log(err);
        }
      };fetchData(API_URL)
    },[API_URL])
  const imgAndDetails__figure = useRef(null);
    const phoneDetails = useRef(null);
    const offers = useRef(null);
    const imgAndDetails__notice = useRef(null);
    const imgAndDetails__disclimer = useRef(null);
    const BuyPage__buy = useRef(null);
    const [isImgAndDetailsFigureVisible, setImgAndDetailsFigureVisible] = useState(false);
    const [isPhoneDetails, setIsPhoneDetails] = useState(false);
    const [isOffersVisible, setIsOffersVisible] = useState(false);
    const [isImgAndDetailsNoticeVisible, setIsImgAndDetailsNoticeVisible] = useState(false);
    const [isImgAndDetailsDisclimerVisible, setIsImgAndDetailsDisclimerVisible] = useState(false);
    const [isBuyPageBuyVisible, setIsBuyPageBuyVisible] = useState(false);
    useEffect(() => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.target === imgAndDetails__figure.current) {
              setImgAndDetailsFigureVisible(entry.isIntersecting);
            }
            if (entry.target === phoneDetails.current) {
              setIsPhoneDetails(entry.isIntersecting);
            }
            if (entry.target === offers.current) {
              setIsOffersVisible(entry.isIntersecting);
            }
            if (entry.target === imgAndDetails__notice.current) {
              setIsImgAndDetailsNoticeVisible(entry.isIntersecting);
            }
            if (entry.target === imgAndDetails__disclimer.current) {
              setIsImgAndDetailsDisclimerVisible(entry.isIntersecting);
            }
            if (entry.target === BuyPage__buy.current) {
              setIsBuyPageBuyVisible(entry.isIntersecting);
            }
          });
        },
        {
          threshold: 0.5,
        }
      );
  
      if (imgAndDetails__figure.current) {
        observer.observe(imgAndDetails__figure.current);
      }
      if (phoneDetails.current) {
        observer.observe(phoneDetails.current);
      }
      if (offers.current) {
        observer.observe(offers.current);
      }
      if (imgAndDetails__notice.current) {
        observer.observe(imgAndDetails__notice.current);
      }
      if (imgAndDetails__disclimer.current) {
        observer.observe(imgAndDetails__disclimer.current);
      }
      if (BuyPage__buy.current) {
        observer.observe(BuyPage__buy.current);
      }
      
    }, []);
    const getFieldValue = (fieldName) => {      
      return mobile?.[fieldName] || 'N/A';
    };
  return (
    <main>
      <div className="BuyPage">
        <div className="BuyPage__imgAndDetails BuyPage__Childrens">
          <figure ref={imgAndDetails__figure} className={`imgAndDetails imgAndDetails__figure ${isImgAndDetailsFigureVisible ? 'animate' : ''}`}>
            <img src={getFieldValue('mobileImage')}
          alt={getFieldValue('mobileName')}
          title={getFieldValue('mobileName')}
            width='200px'
            height='200px'
            />
            <div className="navigationOfImageDetails">
              <a href="#imgAndDetails__figcaption">
                <p>SCROLL DOWN</p>
                <FaChevronDown />
              </a>
            </div>
          </figure>
          <figcaption id='imgAndDetails__figcaption' className="imgAndDetails__figcaption imgAndDetails">
            <div className='phoneDetails' >
              <div ref={phoneDetails} className={`allPhoneDetails ${isPhoneDetails ? 'animate' : ''}`}>
                <h1>{getFieldValue('mobileName')}</h1>
                <p>{getFieldValue('mobileRamRom')}</p>
                <p>{getFieldValue('mobileResolution')}</p>
                <p>{getFieldValue('mobileCamera')}</p>
                <p>{getFieldValue('mobileBattery')}</p>
                <p>{getFieldValue('mobileOs')}</p>
              </div>
            </div>
            <div ref={offers} className={`offers ${isOffersVisible ? 'animate' : ''}`}>
              <Offers />
            </div>
          </figcaption>  
          <div ref={imgAndDetails__notice} className={`imgAndDetails imgAndDetails__notice ${isImgAndDetailsNoticeVisible ? 'animate' : ''}`}>
            <Notice />
          </div>
          <div ref={imgAndDetails__disclimer} className={`imgAndDetails imgAndDetails__disclimer ${isImgAndDetailsDisclimerVisible ? 'animate' : ''}`}>
            <Disclimer />
          </div>
        </div>
      <div ref={BuyPage__buy} className={`BuyPage__buy BuyPage__Childrens ${isBuyPageBuyVisible ? 'animate' : ''}`}>
        <h2 className='buy__priceOfPhone'>{getFieldValue('mobilePrice')}</h2>
        <Link to={`/orderPage/${id}`}><h3 className='buy__buyButton'>Order now</h3></Link>
      </div>
    </div>
  </main>
  )
}

export default BuyPage