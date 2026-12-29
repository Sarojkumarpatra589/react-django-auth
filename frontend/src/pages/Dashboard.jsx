import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("profile/");
                setUser(response.data);
            } catch {
                localStorage.removeItem("access");
                localStorage.removeItem("refresh");
                navigate("/login", { replace: true });
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");

        navigate("/login", { replace: true });
    };

    if (loading) return <p>Loading dashboard...</p>;

    if (!user) return null;

    return (
        <div className="dashboard">
            <nav className="navbar">
                <h2>MiniApp Dashboard</h2>

                <button onClick={handleLogout}>
                    Logout
                </button>
            </nav>

            <main className="dashboard-content">
                <h1>Hello, {user.username}!</h1>

                <p>Welcome to your dashboard.</p>

                <div className="dashboard-card">
                    <h3>Account Information</h3>

                    <p><strong>Username:</strong> {user.username}</p>
                    <p><strong>Email:</strong> {user.email}</p>
                    <p><strong>User ID:</strong> {user.id}</p>
                </div>
            </main>
        </div>
    );
}

export default Dashboard;