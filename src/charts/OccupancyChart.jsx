import { Line } from "react-chartjs-2";

function OccupancyChart() {
  const data = {
    labels: ["9AM", "10AM", "11AM", "12PM", "1PM", "2PM"],
    datasets: [
      {
        label: "Live Occupancy",
        data: [40, 65, 90, 120, 100, 128],
        borderColor: "#4ade80",
        backgroundColor: "rgba(74, 222, 128, 0.2)",
        tension: 0.4,
      },
    ],
  };

  return <Line data={data} />;
}

export default OccupancyChart;
