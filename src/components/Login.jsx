import { useAuth } from "../context/AuthContext"; 
import { useNavigate } from "react-router-dom";

const Login = ()=>{
    const {login} = useAuth();
    const navigate = useNavigate();

    const handleLogin = (role)=>{
        login(role);
        navigate(role==="admin"?"/admin":"/customer");
    };
    return(
        <div style={{padding: 20}}>
            <h2>Login</h2>
            <button onClick={()=> handleLogin("admin")}>Login as Admin</button> <br />
            <button onClick={()=> handleLogin("customer")}>
                Login as Customer
            </button>
        </div>
    );
};
export default Login;