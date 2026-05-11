import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import OtpVerification from "./pages/OtpVerification";
import Dashboard from "./pages/Dashboard";
import ActiveElections from "./pages/ActiveElections";
import VotingPage from "./pages/VotingPage";
import VoteConfirmation from "./pages/VoteConfirmation";
import VoteReceipt from "./pages/VoteReceipt";
import VerifyVote from "./pages/VerifyVote";
import AdminLogin from "./admin/pages/AdminLogin";
import AdminDashboard from "./admin/pages/AdminDashboard";
import ManageElections from "./admin/pages/ManageElections";
import AddCandidates from "./admin/pages/AddCandidates";
import MonitorVoting from "./admin/pages/MonitorVoting";
import AuditLogs from "./admin/pages/AuditLogs";

function App() {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<LandingPage />} />

                <Route path="/register" element={<Register />} />

                <Route path="/login" element={<Login />} />

                <Route path="/otp" element={<OtpVerification />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/elections" element={<ActiveElections />} />

                <Route path="/vote" element={<VotingPage />} />

                <Route path="/confirm-vote" element={<VoteConfirmation />} />

                <Route path="/receipt" element={<VoteReceipt />} />

                <Route path="/verify-vote" element={<VerifyVote />} />

                <Route path="/admin-login" element={<AdminLogin />} />

                <Route path="/admin-dashboard" element={<AdminDashboard />} />

                <Route path="/manage-elections" element={<ManageElections />} />

                <Route path="/add-candidates" element={<AddCandidates />} />

                <Route path="/monitor-voting" element={<MonitorVoting />} />

                <Route path="/audit-logs" element={<AuditLogs />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;