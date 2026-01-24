import axios from 'axios';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import LoadingOFLogSign from '../loading/LoadingOFLogSign';
import "./Login.css";
const LogInForm = ({handleLogAndSign,loginStatus, mobileId}) => {  
    const nav = useNavigate(); 
    const [errMsg, setErrmsg] = useState('');
    const[user_name, setuser_name] = useState('');
    const[password, setpassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const validate =()=>{
      if(user_name.trim().length === 0 || password.length === 0){
          setErrmsg("fill the fields");
          return false
      }
      return true
    }
    const handleLoginAndLogout = async (e) => {
      e.preventDefault()
      if(e.nativeEvent.submitter.name === "Logout"){
        try{
          setErrmsg('')
          setIsLoading(true)
          const response = await axios.post("https://jamermobiles-backend.onrender.com/api/logout",{},{withCredentials : true})
          if(response.data.status === "successfuly logout"){
            console.log(mobileId);
            
            if(mobileId){
              console.log("hello");
              
              nav(`orderPage/${mobileId}`)
            }else{
              nav("/")
              window.location.reload()
            }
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
            setErrmsg("")
            setIsLoading(true)
            const response = await axios.post("https://jamermobiles-backend.onrender.com/api/login",{user_name,password},{withCredentials : true})
            if(response.data.status === "successfuly login"){
              nav("/")
              handleLogAndSign()
            }else if(response.data.status === "userNotFound"){
              setErrmsg("You didn't register yet!! Do the Signup")
            }else if(response.data.status === "password Incorrect"){
              setErrmsg("Enter the correct password")
            }
          }
          catch(err){
            setErrmsg(err.msg)
          }
          finally{
            setIsLoading(false)
          }
        }
      }
    }
  return (
    <>
       <form method="post" onSubmit={(e)=>handleLoginAndLogout(e)} className='loginSignForm'>
          <table className='loginSignTable'>
            {loginStatus === "false" ?
            <tbody className='loginSignTbody'>
              <tr className='inputRows'>
                <th align='centre'><label htmlFor="user_name">User name </label></th>
                <td  colSpan={2}><input type="text" name="user_name" id="user_name" onChange={(e)=>setuser_name(e.target.value)} required style={{color: "var(--FC)"}}/> </td>
              </tr>
              <tr className='inputRows'>
                <th align='centre'><label htmlFor="password">Password </label></th>
                <td  colSpan={2}><input type="password" name="password" id="password" onChange={(e)=>setpassword(e.target.value)} required style={{color: "var(--FC)"}}/></td>
              </tr>
              <tr className='inputRows'>
                <td align='centre'>
                <Link to="/signup" ><p style={{ paddingTop:"5px",color:"var(--FC)" }} className='singnUpButton'>Signup</p> </Link> <br />

                </td>
                <td style={{color: "var(--FC)"}}>{isLoading ? <LoadingOFLogSign /> : errMsg }</td>
                <td cstyle={{ textAlign: 'right' }} >
                  <input type="submit" value="Login" name="logIn" style={{color: "var(--SECONDFC)"}}/><br />
                </td>
              </tr>
            </tbody> :
            <tbody className='loginSignTbody'>
              <tr className='inputRows'><td style={{color:"var(--FC)" }}>Are you sure want to logout!!</td></tr>
              <tr className='inputRows'><td align='center'><input type="submit" value="Logout" name='Logout' style={{color: "var(--SECONDFC)"}}/></td></tr>
            </tbody>
            }
          </table>
      </form>
    </>
  )
}
export default LogInForm