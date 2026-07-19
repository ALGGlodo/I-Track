import "./Navbar.css";
import { CircleUser } from "lucide-react";

function Navbar() {
    return (
        <nav className="navbar-links">
            <div className="logo">
                <span className="ITRACK">I-Track</span>
            </div>

            <div className="links">
                <a href="#home">Home</a>
                <a href="#budget">My Budget</a>
                <a href="#track">Track Expenses</a>
                <a href="#goals">Goals</a>
            </div>

            <div className="account-link">
                <a href="#account">Account <CircleUser /></a>
            </div>
        </nav>
    );
}

export default Navbar