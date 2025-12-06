import React, { useState } from "react";
import Button from "./Button";


export default function Calculator() {
const [display, setDisplay] = useState("0");


const handleClick = (value) => {
if (value === "C") return setDisplay("0");
if (value === "=") {
try {
const safe = display.replace(/×/g, "*").replace(/÷/g, "/");
// eslint-disable-next-line no-eval
setDisplay(String(eval(safe)));
} catch {
setDisplay("Error");
}
return;
}


setDisplay((prev) => (prev === "0" ? value : prev + value));
};


const buttons = [
["C", "÷", "×", "-"],
["7", "8", "9", "+"],
["4", "5", "6", "="],
["1", "2", "3"],
["0", "."]
];


return (
<div className="calc-box">
<div className="display">{display}</div>
<div className="button-grid">
{buttons.flat().map((b) => (
<Button key={b} value={b} onClick={() => handleClick(b)} />
))}
</div>
</div>
);
}