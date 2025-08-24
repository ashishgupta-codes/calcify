import React, { useState } from "react";
import "./loan.css";

function Loan() {
    const [amount, setAmount] = useState("");
    const [rate, setRate] = useState("");
    const [years, setYears] = useState("");
    const [emi, setEmi] = useState(null);

    const calculateEMI = (e) => {
        e.preventDefault();

        const P = parseFloat(amount);
        const annualRate = parseFloat(rate);
        const N = parseFloat(years) * 12;

        if (!P || !annualRate || !N) {
            alert("Please fill all fields correctly");
            return;
        }

        const R = annualRate / 12 / 100;
        const EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);

        setEmi(EMI.toFixed(2));
    };

    return (

        <div className="loan-calc-container">
            <h2>Loan EMI Calculator</h2>
            <form className="loan-calc-form" onSubmit={calculateEMI}>
                <label>Loan Amount (₹)</label>
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter loan amount"
                    required
                />

                <label>Annual Interest Rate (%)</label>
                <input
                    type="number"
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    placeholder="Enter interest rate"
                    required
                />

                <label>Duration (Years)</label>
                <input
                    type="number"
                    value={years}
                    onChange={(e) => setYears(e.target.value)}
                    placeholder="Enter years"
                    required
                />

                <button type="submit">Calculate EMI</button>
            </form>

            {emi && (
                <div className="emi-result">
                    <h3>Your Monthly EMI: ₹{emi}</h3>
                </div>
            )}
        </div>
    );
}

export default Loan;
