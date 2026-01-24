import React, { useEffect, useState } from 'react'
import "./orderPage.css"
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import LoadingOFLogSign from '../../Components/loading/LoadingOFLogSign';

const OrderPage = ({loginStatus}) => {
  const [mobile, setMobile] = useState([])
  const {id} = useParams()
  const orderItem_id = id;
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
  const[errMsg, setErrmsg] = useState('');
  const[customer_name, setCustomer_name] = useState('');
  const[phoneno, setPhoneno] = useState('');
  const[address, setaddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const nav = useNavigate();
  const validate = () => {
    if(customer_name.trim().length === 0 || phoneno.length === 0 ||address.trim().length === 0){
      setErrmsg("fill the fields");
      return false;
    }
    return true;
  }
  const getFieldValue = (fieldName) => {
    return mobile?.[fieldName] || 'N/A';
  };
  const handleOrder = async (e) =>{
    e.preventDefault();
    if(loginStatus !== "true"){
      localStorage.setItem("flag", JSON.stringify(orderItem_id))
      nav("/login")
    }
    else{
      if(!validate()){
        return;
      }
      else{
        try{
          setErrmsg('');
          setIsLoading(true);
          const response = await axios.post("https://jamermobiles-backend.onrender.com/api/order",{customer_name, phoneno, address, orderItem_id},{withCredentials : true})   
        /*  console.log(response); */
          if(response.data.status === "success"){
            
            nav("/");
            alert("your order has successfully placed!!!")
          }else {
            setErrmsg("please try again")
          }
        }catch(err){          
          setErrmsg(err.msg); 
        } 
        finally{
          setIsLoading(false);
        }
      }
    }
  }
  return (
    <div className='OrderPage'>
        <form method='post' onSubmit={handleOrder}>
            <table>
              <thead className='orderTebleThead'>
                <tr className='mobileDescriptions'>
                  <th align='center'>
                    <figure>
                    <img src={getFieldValue('mobileImage')}
                      alt={getFieldValue('mobileName')}
                      title={getFieldValue('mobileName')}
                      width='100px'
                      height='100px'
                    />
                    </figure>
                  </th>
                  <td align='center'>
                    <figcaption>
                      <div>
                        <div>
                          <h1>{getFieldValue('mobileName')}</h1>
                          <p>{getFieldValue('mobileRamRom')}</p>
                          <p>{getFieldValue('mobileResolution')}</p>
                          <p>{getFieldValue('mobileCamera')}</p>
                          <p>{getFieldValue('mobileBattery')}</p>
                          <p>{getFieldValue('mobileOs')}</p>
                        </div>
                      </div>
                    </figcaption>
                  </td>
                </tr>
              </thead>
              <tbody className='orderTebleTBody'>
                <tr className='inputRows'>
                  <th><label htmlFor="name">Name </label></th>
                  <td><input type="text" name="name" id="name" onChange={(e)=>setCustomer_name(e.target.value)} style={{color: "var(--FC)"}}/></td>
                </tr>
                <tr className='inputRows'>
                  <th><label htmlFor="phoneNumber">Phone no</label></th>
                  <td ><input type="text" name="phoneNumber" id="phoneNumber" onChange={(e)=>setPhoneno(e.target.value)} style={{color: "var(--FC)"}}/></td>
                </tr>
                <tr className='inputRows'>
                  <th><label htmlFor="address">Address</label></th>
                  <td ><input type="text" name="address" id="address" onChange={(e)=>setaddress(e.target.value)} style={{color: "var(--FC)"}}/></td>
                </tr >
                <tr className='inputRows'style={{color: "var(--FC)"}}>
                  <th><label htmlFor="payMethod">Pay method</label></th>
                  <td >Cash on delivery<input type="checkbox" name="payMethod" id="payMethod" defaultChecked /></td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td style={{color: "var(--FC)"}}>{isLoading ? <LoadingOFLogSign /> : errMsg }</td>       
                  <td colSpan={2} align='right'>
                    <input type="submit" name="submit" value="Buy" style={{color: "var(--SECONDFC)"}}/>
                  </td>
                </tr>
              </tfoot>
            </table>
        </form>

    </div>
  )
}

export default OrderPage