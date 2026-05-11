import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AdminLogin.css";

function AdminLogin() {
    const navigate = useNavigate();
    const [adminData, setAdminData] = useState({
        adminId: "",
        password: ""
    });

    const handleChange = (event) => {

        setAdminData({
            ...adminData,
            [event.target.name]: event.target.value
        });

    };

    const handleSubmit = (event) => {

        event.preventDefault();

        if (
            adminData.adminId === "" ||
            adminData.password === ""
        ) {
            alert("All fields are required");
            return;
        }

        alert("Admin Login Successful");
        navigate("/admin-dashboard");

    };

    return (

        <div className="admin-login-container">

            <form
                className="admin-login-form"
                onSubmit={handleSubmit}
            >

                <h1>Admin Login</h1>

                <label>Admin ID</label>

                <input
                    type="text"
                    name="adminId"
                    value={adminData.adminId}
                    onChange={handleChange}
                    placeholder="Enter admin ID"
                />

                <label>Password</label>

                <input
                    type="password"
                    name="password"
                    value={adminData.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                />

                <button>
                    Login
                </button>

            </form>

        </div>

    );
}

export default AdminLogin;