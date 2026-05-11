import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {
                    const navigate = useNavigate();
    return (
        <>

            <Navbar />

            <div className="dashboard-container">

                <div className="dashboard-content">

                    <h1>Welcome, Shareholder</h1>

                    <div className="dashboard-cards">

                        <div className="dashboard-card">

                            <h3>Shareholder Information</h3>

                            <p>Shareholder ID: SH1023</p>

                            <p>Total Shares: 250</p>

                            <p>Status: Verified</p>

                        </div>

                        <div className="dashboard-card">

                            <h3>Active Elections</h3>

                            <p>2 Elections Currently Active</p>

                            <button onClick={() => navigate("/elections")}>
                                 View Elections
                            </button>

                        </div>

                        <div className="dashboard-card">

                            <h3>Voting History</h3>

                            <p>Previously participated elections</p>

                        </div>

                    </div>

                </div>

            </div>

            <Footer />

        </>
    );
}

export default Dashboard;