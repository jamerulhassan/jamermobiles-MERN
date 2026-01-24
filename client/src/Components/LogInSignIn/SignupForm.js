import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import LoadingOFLogSign from '../loading/LoadingOFLogSign';
import "./Login.css";
const SignupForm = ({handleLogAndSign, loginStatus}) => {
    const[errMsg, setErrmsg] = useState('');
    const[user_name, setuser_name] = useState('');
    const[password, setpassword] = useState('');
    const[address, setaddress] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const nav = useNavigate();
    const validate = () => {
      if(user_name.trim().length === 0 || password.length === 0 ||address.trim().length === 0){
        setErrmsg("fill the fields");
        return false;
      }
      return true;
    }
    const handleSignup= async (e)=>{ 
      e.preventDefault();
      if(loginStatus === "true"){
        try{
          setErrmsg('')
          setIsLoading(true)
          
          const response = await axios.post("https://jamermobiles-backend.onrender.com/api/signout",{},{withCredentials:true})
                    console.log("inside os the sign in form signout");

          console.log(response.data);
          
          if(response.data.status === "successfuly signout"){
              nav("/")
              handleLogAndSign()
              console.log("insde of signout");
          }

        }catch(err){
          setErrmsg(err.msg)
        }
        finally{
          setIsLoading(false)
        }
      }else{
        if(!validate()){
          return;
        }else{
          try{
            setErrmsg('');
            setIsLoading(true);
            const response = await axios.post("https://jamermobiles-backend.onrender.com/api/signin",{user_name, password, address},{ withCredentials: true })   
            if(response.data.status === "success"){
              const orderItem_id = JSON.parse(localStorage.getItem("flag"))
              if(orderItem_id){
                nav(`orderPage/${orderItem_id}`)
              }else{
                nav("/")
              }
              handleLogAndSign();
            }else if(response.data.status === "user_name is already taken"){
              setErrmsg("user name is already taken")
            }else{
              setErrmsg(response.data.message);
            }  
          }catch(err){
            setErrmsg(err.message); 
             console.log(err);
          }
          finally{
            setIsLoading(false);
          }
        }
      }
    }
  return (
    <>
    <form method="post" onSubmit={handleSignup} className='loginSignForm'>
          <table className='loginSignTable'>
            {loginStatus === "false" ? 
              <tbody className='loginSignTbody'>
                <tr className='inputRows'>
                  <th align='centre'><label htmlFor="user_name">User name </label></th>
                  <td ><input type="text" name="user_name" id="user_name" onChange={(e)=>setuser_name(e.target.value)} required style={{color: "var(--FC)"}}/> </td>
                  
                </tr>
                <tr className='inputRows'>
                  <th align='centre'><label htmlFor="password">Password </label></th>
                  <td ><input type="password" name="password" id="password" onChange={(e)=>setpassword(e.target.value)} required style={{color: "var(--FC)"}}/></td>
                </tr>
                <tr className='inputRows'>
                  <th align='centre'><label htmlFor="address">Address </label></th>
                  <td ><input type="text" name="address" id="address" onChange={(e)=>setaddress(e.target.value)} required style={{color: "var(--FC)"}}/></td>
                </tr>
                <tr className='inputRows'>
                  <td style={{color: "var(--FC)"}}>{isLoading ? <LoadingOFLogSign /> : errMsg }</td>
                  <td align='centre'>
                    <input type="submit" value="Signup" name="Signup" style={{color: "var(--SECONDFC)"}}/> <br />
                </td>
                </tr>
            </tbody> :
            <tbody className='loginSignTbody'>
                <tr className='inputRows'><td style={{color:"var(--FC)" }}>Are you sure want to signout!!</td></tr>
                <tr className='inputRows'>
                  <td align='centre' style={{color: "var(--FC)"}}>{isLoading ? <LoadingOFLogSign /> : errMsg }</td>
                  <td align='centre'>
                    <input type="submit" value="Signout" name="Signout" style={{color: "var(--SECONDFC)"}}/> <br />
                </td>
                </tr>
            </tbody> }
        </table>
      </form>
      
    </>
  )
}

export default SignupForm