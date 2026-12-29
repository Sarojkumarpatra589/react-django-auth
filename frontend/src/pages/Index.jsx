import { Link } from "react-router-dom";

function Index() {
    return (
        <div className="page">
            <nav className="navbar">
                <h2>MiniApp</h2>

                <div>
                    <Link to="/login">Login</Link>
                    <Link to="/register" className="nav-button">
                        Get Started
                    </Link>
                </div>
            </nav>

            <section className="hero">
                <h1>Welcome to MiniApp</h1>

                <p>
                    A simple React and Django full-stack application.
                    Register, log in and manage your dashboard.
                </p>

                <Link to="/register" className="primary-button">
                    Create Account
                </Link>
            </section>
        </div>
    );
}

export default Index;