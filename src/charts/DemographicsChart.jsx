import { Pie } from "react-chartjs-2";

function DemographicsChart() {
  const data = {
    labels: ["Male", "Female"],
    datasets: [
      {
        data: [60, 40],
        backgroundColor: ["#60a5fa", "#f472b6"],
      },
    ],
  };

  return <Pie data={data} />;
}

export default DemographicsChart;
