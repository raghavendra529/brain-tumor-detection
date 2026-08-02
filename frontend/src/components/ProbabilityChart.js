import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function ProbabilityChart({ probabilities }) {
  // If probabilities prop is null or undefined, render nothing
  if (!probabilities) return null;

  // Define colors for different classes
  const colors = {
    glioma: "rgba(14, 165, 233, 0.8)",      // secondary color
    meningioma: "rgba(168, 85, 247, 0.8)",  // purple
    notumor: "rgba(16, 185, 129, 0.8)",     // emerald
    pituitary: "rgba(245, 158, 11, 0.8)"    // amber
  };

  const labels = Object.keys(probabilities).map(
    key => key.charAt(0).toUpperCase() + key.slice(1)
  );
  
  const values = Object.values(probabilities).map(val => (val * 100).toFixed(2));
  
  const backgroundColors = Object.keys(probabilities).map(key => colors[key] || "#0ea5e9");

  const data = {
    labels: labels,
    datasets: [
      {
        label: "Probability (%)",
        data: values,
        backgroundColor: backgroundColors,
        borderRadius: 6,
      },
    ],
  };

  const options = {
    indexAxis: 'y', // Horizontal bar chart
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.9)',
        titleColor: '#f8fafc',
        bodyColor: '#f8fafc',
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: function(context) {
            return `${context.parsed.x.toFixed(2)}%`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
        ticks: {
          color: '#94a3b8',
          font: { family: "'Inter', sans-serif" }
        },
        max: 100,
        min: 0
      },
      y: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#e2e8f0',
          font: { family: "'Inter', sans-serif", weight: '500' }
        }
      }
    }
  };

  return (
    <div style={{ height: "240px", width: "100%" }}>
      <Bar data={data} options={options} />
    </div>
  );
}

export default ProbabilityChart;