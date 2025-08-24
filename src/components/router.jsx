import { Routes, Route } from "react-router-dom";
import Cards from "./card";
import BMI from "./bmi";
import Age from "./age";
import Loan from "./loan";
import Simple from "./simplecalc";

export default function Combined() {
    return (
        <Routes>
            <Route path="/" element={<Cards />} />
            <Route path="/bmi" element={<BMI />} />
            <Route path="/age" element={<Age />} />
            <Route path="/loan" element={<Loan />} />
            <Route path="/simple" element={<Simple />} />
        </Routes>
    );
}
