import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Login.css";

function Login() {

    const [loginData, setLoginData] = useState({
        shareholderId: "",
        password: ""
    });
    const navigate = useNavigate();

    const handleChange = (event) => {

        setLoginData({
            ...loginData,
            [event.target.name]: event.target.value
        });

    };

    const handleSubmit = (event) => {

        event.preventDefault();

        if (
            loginData.shareholderId === "" ||
            loginData.password === ""
        ) {
            alert("All fields are required");
            return;
        }

        alert("OTP Sent Successfully");

        navigate("/otp");
    };

    return (
        <>

            <Navbar />

            <div className="login-container">

                <form className="login-form" onSubmit={handleSubmit}>

                    <h1>Login</h1>

                    <label>Shareholder ID</label>

                    <input
                        type="text"
                        name="shareholderId"
                        value={loginData.shareholderId}
                        onChange={handleChange}
                        placeholder="Enter shareholder ID"
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        value={loginData.password}
                        onChange={handleChange}
                        placeholder="Enter password"
                    />
                     <p className="otp-info">
                        OTP will be sent to your registered email after login.
                    </p>
                    
                    <button>Login</button>
                   
                </form>

            </div>

            <Footer />

        </>
    );
}

export default Login;