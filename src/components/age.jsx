import React, { useState, useEffect } from "react";
import "./age.css";

const AgeCalculator = () => {
    const [currentDate, setCurrentDate] = useState("");
    const [dob, setDob] = useState("");
    const [age, setAge] = useState("");

    // auto-fill current date when component loads
    useEffect(() => {
        const today = new Date().toISOString().split("T")[0];
        setCurrentDate(today);
    }, []);

    const calculateAge = () => {
        if (!dob || !currentDate) {
            setAge("Please select both dates.");
            return;
        }

        const birth = new Date(dob);
        const current = new Date(currentDate);

        if (birth > current) {
            setAge("DOB cannot be greater than current date!");
            return;
        }

        let years = current.getFullYear() - birth.getFullYear();
        let months = current.getMonth() - birth.getMonth();
        let days = current.getDate() - birth.getDate();

        if (days < 0) {
            months--;
            days += new Date(
                current.getFullYear(),
                current.getMonth(),
                0
            ).getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        setAge(`${years} Years, ${months} Months, ${days} Days`);
    };

    return (
        <div className="age-container">
            <h2>🎂 Age Calculator</h2>

            <div className="input-group">
                <label>Current Date:</label>
                <input
                    type="date"
                    value={currentDate}
                    onChange={(e) => setCurrentDate(e.target.value)}
                />
            </div>

            <div className="input-group">
                <label>Date of Birth:</label>
                <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                />
            </div>

            <button onClick={calculateAge}>Calculate Age</button>

            {age && <p className="result">👉 {age}</p>}
        </div>
    );
};

export default AgeCalculator;
