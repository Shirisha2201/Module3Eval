import { useAuth } from "../context/AuthContext";
const Navbar =()=> {
    const { user, logout} = useAuth();

    return(
        <div style={{padding:10, background: "#eee"}}>
            <strong>Restaurant App</strong>
            {user && (
                <button style={{marginLeft:20}} onClick={logout}>
                    Logout
                </button>
            )}
        </div>
    );
};
export default Navbar;