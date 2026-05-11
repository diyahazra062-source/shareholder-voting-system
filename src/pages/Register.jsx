import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/Register.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
function Register() {
            const [formData, setFormData] = useState({
                fullName: "",
                email: "",
                password: "",
                shareholderId: "",
                shares: ""
            });
            const navigate = useNavigate();

            const handleChange = (event) => {

                setFormData({
                    ...formData,
                    [event.target.name]: event.target.value
                });

            };
            const handleSubmit = (event) => {
            event.preventDefault();

            if (
                formData.fullName === "" ||
                formData.email === "" ||
                formData.password === "" ||
                formData.shareholderId === "" ||
                formData.shares === ""
            ) {
                alert("All fields are required");
                return;
            }

        // Full Name validation
        const namePattern = /^[A-Za-z ]+$/;

        if (!namePattern.test(formData.fullName)) {
            alert("Name should contain only letters");
            return;
        }

        // Password validation
        const passwordPattern =
        /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

        if (!passwordPattern.test(formData.password)) {
            alert(
                "Password must contain 8 characters, 1 uppercase letter, 1 number and 1 special character"
            );
            return;
        }

        // Shares validation
        if (formData.shares <= 0) {
            alert("Shares must be greater than 0");
            return;
        }
        
        alert("Registration Successful");
        setFormData({
            fullName: "",
            email: "",
            password: "",
            shareholderId: "",
            shares: ""
        });

navigate("/login");
        };
    return (
        <>
        <Navbar />
        <div className="register-container">

           <form className="register-form" onSubmit={handleSubmit}>
                <h1>Create Account</h1>
                <label>Full Name</label>
                <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                />
                <label>Email Address</label>
                <input 
                    type="email"
                    name="email"
                    value={formData.email} 
                    onChange={handleChange}
                    placeholder="Enter your email" 
                />
                <label>Password</label>
                <input 
                    type="password" 
                     name="password"
                    value={formData.password} 
                    onChange={handleChange}
                    placeholder="Enter strong password" 
                />
               <label>Shareholder ID</label>
                    <input
                        type="text"
                        name="shareholderId"
                        value={formData.shareholderId}
                        onChange={handleChange}
                        placeholder="Enter shareholder ID"
                    />

                    <label>Number of Shares</label>
                    <input
                        type="number"
                        name="shares"
                        value={formData.shares}
                        onChange={handleChange}
                        placeholder="Enter number of shares"
                    />

                <button>Register</button>

            </form>

        </div>
         <Footer />
         </>
    );
}

export default Register;