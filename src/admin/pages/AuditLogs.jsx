import "../styles/AuditLogs.css";

function AuditLogs() {

    return (

        <div className="audit-container">

            <h1>Audit Logs</h1>

            <div className="log-card">

                <p>Admin logged in - 10:30 AM</p>

            </div>

            <div className="log-card">

                <p>Election created - Board Election 2026</p>

            </div>

            <div className="log-card">

                <p>Candidate added - Rahul Sharma</p>

            </div>

            <div className="log-card">

                <p>Election stopped - Financial Policy Vote</p>

            </div>

        </div>

    );
}

export default AuditLogs;