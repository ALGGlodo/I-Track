import { FaCcVisa } from "react-icons/fa6";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Lightbulb } from "lucide-react"
import './Hero.css';

function Hero() {
   return (
    <main className="page">
        <section className="hero">
            <div className="hero-headings">
                <span className="greetings">Good Morning! Track your money with ease</span>
                <p className="description">I-Track is a budget tracker website that helps you manage your finances effectively.</p>
            </div>
            <div className="balance-card">
                <div className="balance">
                    <div className="balance-box">
                        <span className="balance-label">Total Balance</span>
                        <span className="balance-amount">$5,000</span>
                        <p className="monthly-salary">Monthly Salary: $10,000</p>
                    </div>
                </div>
                <FaCcVisa className="card-brand-icon" />
            </div>
        </section>

        <section className="analytics">
            <h2 className="analytics-title">Analytics</h2>
            <p className="analytics-description">Track your spending and income with our analytics tool</p>
            <AnalyticsDonut />
        </section>
    </main>
)
}

export default Hero