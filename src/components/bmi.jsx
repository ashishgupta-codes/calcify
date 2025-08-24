import React, { useState } from "react";
import "./bmi.css";

function BMI() {
    const [weight, setWeight] = useState("");
    const [height, setHeight] = useState("");
    const [age, setAge] = useState("");
    const [gender, setGender] = useState("");
    const [bmi, setBmi] = useState(null);
    const [category, setCategory] = useState("");

    const calculateBMI = () => {
        if (weight && height && age && gender) {
            const heightInMeters = Number(height) / 100;
            const bmiValue = (
                Number(weight) /
                (heightInMeters * heightInMeters)
            ).toFixed(1);

            setBmi(bmiValue);

            // Set category
            if (bmiValue < 18.5) setCategory("underweight");
            else if (bmiValue >= 18.5 && bmiValue <= 24.9) setCategory("normal");
            else if (bmiValue >= 25 && bmiValue <= 29.9) setCategory("overweight");
            else setCategory("obese");
        } else {
            alert("Please fill all fields!");
        }
    };

    return (
        <>

            <div className="bmi-page">
                <div className="bmi-card">
                    <h2 className="bmi-title">BMI Calculator</h2>

                    {/* Weight */}
                    <input
                        type="number"
                        placeholder="Enter weight (kg)"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="bmi-input"
                    />

                    {/* Height */}
                    <input
                        type="number"
                        placeholder="Enter height (cm)"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        className="bmi-input"
                    />

                    {/* Age */}
                    <input
                        type="number"
                        placeholder="Enter age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="bmi-input"
                    />

                    {/* Gender */}
                    <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        className="bmi-input"
                    >
                        <option value="">Select gender</option>
                        <option value="male">Male ♂️</option>
                        <option value="female">Female ♀️</option>
                        <option value="other">Other ⚧️</option>
                    </select>

                    {/* Button */}
                    <button onClick={calculateBMI} className="bmi-button">
                        Calculate BMI
                    </button>

                    {/* Result */}
                    {bmi && (
                        <h3 className={category}>
                            Your BMI: {bmi} ({category})
                            <br />
                            Age: {age}, Gender: {gender}
                        </h3>
                    )}
                </div>
            </div>
        </>
    );
}

export default BMI;
