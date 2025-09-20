document.addEventListener("DOMContentLoaded", () => {
  const exploreBtn = document.getElementById("exploreBtn");
  const dataContainer = document.getElementById("data-container");
  const themeToggle = document.getElementById("themeToggle");

  // Example token dataset
  const tokenPrices = [12, 15, 18, 14, 20, 24, 22];
  const timeLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  // Create Chart.js chart
  const ctx = document.getElementById("tokenChart").getContext("2d");
  let tokenChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: timeLabels,
      datasets: [
        {
          label: "Token A Price (USD)",
          data: tokenPrices,
          borderColor: "#14f195",
          backgroundColor: "rgba(20, 241, 149, 0.2)",
          fill: true,
          tension: 0.3,
          pointBackgroundColor: "#9945ff",
          pointRadius: 5,
        },
      ],
    },
    options: {
      responsive: true,
      plugins: {
        legend: { labels: { color: "#fff" } },
      },
      scales: {
        x: {
          ticks: { color: "#fff" },
          grid: { color: "rgba(255,255,255,0.1)" },
        },
        y: {
          ticks: { color: "#fff" },
          grid: { color: "rgba(255,255,255,0.1)" },
        },
      },
    },
  });

  // Explore button loads data
  exploreBtn.addEventListener("click", () => {
    dataContainer.innerHTML = "<p>🚀 Loading token data...</p>";

    setTimeout(() => {
      dataContainer.innerHTML = `
        <ul>
          <li>Token A: $${tokenPrices[tokenPrices.length - 1]}</li>
          <li>Token B: $67.89</li>
          <li>Token C: $101.11</li>
        </ul>
      `;

      // Update chart with random new data
      tokenChart.data.datasets[0].data = tokenPrices.map(
        p => p + Math.floor(Math.random() * 5 - 2)
      );
      tokenChart.update();
    }, 1500);
  });

  // Dark/Light mode toggle
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    themeToggle.textContent =
      document.body.classList.contains("light-mode") ? "☀️" : "🌙";
  });
});
