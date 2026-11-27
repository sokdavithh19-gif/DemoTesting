
// Training dataset
const X = [1, 2, 3, 4, 5];
const y = [52, 58, 65, 70, 80];

// Calculate slope and intercept
const meanX = X.reduce((a, b) => a + b) / X.length;
const meanY = y.reduce((a, b) => a + b) / y.length;

let numerator = 0;
let denominator = 0;

for (let i = 0; i < X.length; i++) {
    numerator += (X[i] - meanX) * (y[i] - meanY);
    denominator += (X[i] - meanX) ** 2;
}

const slope = numerator / denominator;
const intercept = meanY - slope * meanX;

// Predict score
function predictScore() {

    const hours = Number(
        document.getElementById("hours").value
    );

    const result = document.getElementById("result");

    if (document.getElementById("hours").value === "" ||
        !Number.isFinite(hours) || hours < 0) {

        result.innerText = "Please enter valid study hours.";
        return;
    }

    const prediction = intercept + slope * hours;

    result.innerText =
        "Predicted Exam Score: " + prediction.toFixed(2);

    if (hours < 1 || hours > 5) {
        result.innerText +=
            " (Outside training data range)";
    }
}

// Create chart
const predicted = X.map(
    hours => intercept + slope * hours
);

new Chart(document.getElementById("chart"), {
    type: "scatter",

    data: {
        datasets: [
            {
                label: "Actual Scores",
                data: X.map((hours, i) => ({
                    x: hours,
                    y: y[i]
                })),
                backgroundColor: "blue"
            },
            {
                label: "Regression Line",
                data: X.map((hours, i) => ({
                    x: hours,
                    y: predicted[i]
                })),
                type: "line",
                borderColor: "red",
                showLine: true,
                pointRadius: 0
            }
        ]
    },

    options: {
        scales: {
            x: {
                title: {
                    display: true,
                    text: "Study Hours"
                }
            },
            y: {
                title: {
                    display: true,
                    text: "Exam Score"
                }
            }
        }
    }
});
