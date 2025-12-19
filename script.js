function generateForecast() {
  document.getElementById("forecastResult").innerHTML =
    "📊 Produk diprediksi trending: Wireless Earbuds (+28%)";
}

function analyzeSentiment() {
  const text = document.getElementById("review").value;
  let result = "Netral 😐";

  if (text.includes("bagus") || text.includes("mantap")) {
    result = "Positif 😊";
  } else if (text.includes("jelek") || text.includes("buruk")) {
    result = "Negatif 😠";
  }

  document.getElementById("sentimentResult").innerText =
    "Hasil Analisis: " + result;
}


const labels = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep"
];

// Data aktual
const actualData = [120, 135, 150, 165, 180, 195];

// Data hasil forecasting
const forecastData = [null, null, null, null, null, null, 210, 225, 240];

const ctx = document.getElementById("forecastChart").getContext("2d");

new Chart(ctx, {
  type: "line",
  data: {
    labels: labels,
    datasets: [
      {
        label: "Data Aktual",
        data: actualData,
        borderWidth: 2,
        tension: 0.4
      },
      {
        label: "Hasil Forecasting",
        data: forecastData,
        borderDash: [5, 5],
        borderWidth: 2,
        tension: 0.4
      }
    ]
  },
  options: {
    responsive: true,
    plugins: {
      legend: {
        position: "top"
      },
      title: {
        display: true,
        text: "Perbandingan Data Aktual dan Forecasting"
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});