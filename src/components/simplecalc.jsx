import React, { useState } from "react";
import {
    Container,
    Box,
    Typography,
    Button,
    Grid,
    Paper,
    List,
    ListItem,
    Divider,
} from "@mui/material";
import "./simplecalc.css";
export default function Simple() {
    const [expression, setExpression] = useState("");
    const [result, setResult] = useState("0");
    const [tokens, setTokens] = useState([]);
    const [history, setHistory] = useState([]);

    // ✅ Tokenizer: split numbers and operators
    const tokenize = (expr) => {
        return expr.match(/\d+\.?\d*|[+\/*()-]/g) || [];
    };

    const handleClick = (value) => {
        setExpression((prev) => prev + value);
    };

    const handleClear = () => {
        setExpression("");
        setResult("0");
        setTokens([]);
    };

    const handleDelete = () => {
        setExpression((prev) => prev.slice(0, -1));
    };

    const handleEvaluate = () => {
        try {
            // ⚠️ eval is for demo only. For production use math.js
            const res = eval(expression);
            setResult(res);
            setTokens(tokenize(expression));
            setHistory([{ expr: expression, res }, ...history]);
        } catch {
            setResult("Error");
        }
    };

    const buttons = [
        "7", "8", "9", "/",
        "4", "5", "6", "*",
        "1", "2", "3", "-",
        "0", ".", "=", "+",
        "(", ")"
    ];

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>
                {/* Display */}
                <Box sx={{ mb: 2, p: 2, bgcolor: "grey.100", borderRadius: 2 }}>
                    <Typography variant="body1" color="text.secondary">
                        {expression || "0"}
                    </Typography>
                    <Typography variant="h5" color="primary">
                        {result}
                    </Typography>
                </Box>

                {/* Buttons */}
                <Grid container spacing={1}>
                    {buttons.map((btn) => (
                        <Grid item xs={3} key={btn}>
                            <Button
                                fullWidth
                                variant={btn === "=" ? "contained" : "outlined"}
                                color={btn === "=" ? "primary" : "inherit"}
                                onClick={() =>
                                    btn === "=" ? handleEvaluate() : handleClick(btn)
                                }
                            >
                                {btn}
                            </Button>
                        </Grid>
                    ))}
                </Grid>

                {/* Controls */}
                <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
                    <Button variant="outlined" color="error" onClick={handleClear}>
                        Clear
                    </Button>
                    <Button variant="outlined" color="warning" onClick={handleDelete}>
                        Delete
                    </Button>
                </Box>

                {/* Tokens */}
                <Box sx={{ mt: 3 }}>
                    <Typography variant="subtitle1" gutterBottom>
                        Tokens (Entities):
                    </Typography>
                    <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                        {tokens.map((tok, i) => (
                            <Paper
                                key={i}
                                sx={{ px: 1.5, py: 0.5, borderRadius: 2, bgcolor: "grey.200" }}
                            >
                                {tok}
                            </Paper>
                        ))}
                    </Box>
                </Box>

                {/* History */}
                <Box sx={{ mt: 3 }}>
                    <Typography variant="subtitle1" gutterBottom>
                        History:
                    </Typography>
                    <List>
                        {history.map((h, i) => (
                            <React.Fragment key={i}>
                                <ListItem>
                                    <Typography variant="body2">
                                        {h.expr} = <b>{h.res}</b>
                                    </Typography>
                                </ListItem>
                                <Divider />
                            </React.Fragment>
                        ))}
                    </List>
                </Box>
            </Paper>
        </Container>
    );
}
