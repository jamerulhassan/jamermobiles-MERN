
import { useParams } from "react-router-dom";
import "./Login.css";
import LogInForm from "./LogInForm";
const Login = ({handleLogAndSign, loginStatus}) => {
  const {mobileId} = useParams()
  return (
    <div className="register">
        <LogInForm handleLogAndSign = {handleLogAndSign} loginStatus= {loginStatus} mobileId={mobileId}/>
    </div>
  );
};

export default Login;
