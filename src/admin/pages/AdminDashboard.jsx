import "../styles/AdminDashboard.css";
import { useNavigate } from "react-router-dom";
function AdminDashboard() {
const navigate = useNavigate();
    return (
        
        <div className="admin-dashboard-container">

            <h1>Admin Dashboard</h1>

            <div className="admin-cards">

                <div className="admin-card">

                    <h2>Total Elections</h2>

                    <p>5</p>

                </div>

                <div className="admin-card">

                    <h2>Active Elections</h2>

                    <p>2</p>

                </div>

                <div className="admin-card">

                    <h2>Total Votes</h2>

                    <p>1250</p>

                </div>

            </div>

            <div className="admin-buttons">

                <button onClick={() => navigate("/manage-elections")}>
                    Create Election
                </button>

                <button onClick={() => navigate("/add-candidates")}>
                    Add Candidates
                </button>

                <button onClick={() => navigate("/monitor-voting")}>
                    Monitor Voting
                </button>

               <button onClick={() => navigate("/audit-logs")}>
                    Audit Logs
                </button>
            </div>

        </div>

    );
}

export default AdminDashboard;