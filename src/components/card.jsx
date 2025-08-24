import React from "react";
import { Grid, Card, CardContent, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import "./card.css";

export default function Cards() {
    const navigate = useNavigate();

    const calculators = [
        { title: "BMI Calculator", path: "/bmi", desc: "Check your Body Mass Index" },
        { title: "Age Calculator", path: "/age", desc: "Find your exact age in years" },
        { title: "Loan Calculator", path: "/loan", desc: "Estimate your loan repayment" },
        { title: "Simple Calculator", path: "/simple", desc: "Do basic math operations" },
    ];

    const handleOpen = (path) => navigate(path);

    return (
        <div className="cards-container">
            <Grid container spacing={4} justifyContent="center">
                {calculators.map((calc, index) => (
                    <Grid
                        key={index}
                        sx={{
                            flex: "1 1 300px",
                            maxWidth: "400px",
                            minWidth: "250px",
                        }}
                    >
                        <Card className="custom-card">
                            <CardContent>
                                <Typography variant="h6" gutterBottom className="card-title">
                                    {calc.title}
                                </Typography>
                                <Typography variant="body2" color="text.secondary" gutterBottom>
                                    {calc.desc}
                                </Typography>
                                <Button
                                    variant="contained"
                                    className="card-btn"
                                    onClick={() => handleOpen(calc.path)}
                                >
                                    Open
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </div>
    );
}
