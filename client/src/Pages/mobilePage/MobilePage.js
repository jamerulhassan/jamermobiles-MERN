import React, { useEffect } from 'react'
import './commonMobileCss/mobilephoneList.css'
import {useState } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import DisplayPhones from '../../Components/mobilePagesComponent/DisplayPhones'
import Loading from '../../Components/loading/Loading'
const MobilePage = ({handleVisit}) => {
    const {brandName} = useParams();

    const API_URL=`https://jamermobiles-backend.onrender.com/brands/${brandName}`;
    const [mobiles, setmobiles] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [fetchError, setFetchError] = useState(null)
    useEffect(()=>{
      const fetchData = async () =>{
        try {
          const response = await axios.get(API_URL, {withCredentials : true})
          const datas = response.data
          setmobiles(datas.mobiles)
          setFetchError(null)
        } catch (error) {
          setFetchError(error.message)
        } finally {
          setIsLoading(false);
        }
      };fetchData(API_URL)
    },[API_URL])
    return (
      <main>
          <section className="MobilePhoneList">
            {isLoading && <Loading />}
            {fetchError && <p>{`error:${fetchError}`}</p>}
            {!isLoading && !fetchError &&
              mobiles.map((mobile,index)=>(
                <DisplayPhones 
                key= {index} 
                mobile={mobile} 
                handleVisit={handleVisit}
                />
              ))
            }
          </section>  
      </main>
    )
  }
export default MobilePage