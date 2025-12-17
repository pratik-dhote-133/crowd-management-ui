import { useEffect, useState } from "react";
import { socket } from "../socket/socket";
import "../charts/chartConfig";
import OccupancyChart from "../charts/OccupancyChart";
import DemographicsChart from "../charts/DemographicsChart";
import {
  getFootfall,
  getDwellTime,
  getOccupancy,
} from "../api/dashboardApi";

function Dashboard() {
  const [footfall, setFootfall] = useState("--");
  const [dwellTime, setDwellTime] = useState("--");
  const [occupancy, setOccupancy] = useState("--");
  const [error, setError] = useState("");

  /* ===============================
     INITIAL API LOAD (with fallback)
     =============================== */
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [footfallRes, dwellRes, occupancyRes] = await Promise.all([
          getFootfall(),
          getDwellTime(),
          getOccupancy(),
        ]);

        setFootfall(footfallRes?.value ?? "--");
        setDwellTime(dwellRes?.value ?? "--");
        setOccupancy(occupancyRes?.value ?? "--");
        setError("");
      } catch (err) {
        console.error("Dashboard API failed:", err);
        setError("Live data unavailable. Showing demo data.");

        // Demo fallback
        setOccupancy(128);
        setFootfall(842);
        setDwellTime("18 min");
      }
    };

    fetchDashboardData();
  }, []);

  /* ===============================
     SOCKET.IO – LIVE UPDATES
     =============================== */
  useEffect(() => {
    if (!socket) return;

    socket.on("live_occupancy", (data) => {
      if (data?.value !== undefined) {
        setOccupancy(data.value);
      }
    });

    socket.on("alert", (alertData) => {
      console.log("ALERT EVENT:", alertData);
    });

    return () => {
      socket.off("live_occupancy");
      socket.off("alert");
    };
  }, []);

  return (
    <div style={styles.page}>
      <h1>Dashboard</h1>

      {error && <p style={styles.error}>{error}</p>}

      {/* SUMMARY CARDS */}
      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>Live Occupancy</h3>
          <p style={styles.value}>{occupancy}</p>
        </div>

        <div style={styles.card}>
          <h3>Today’s Footfall</h3>
          <p style={styles.value}>{footfall}</p>
        </div>

        <div style={styles.card}>
          <h3>Average Dwell Time</h3>
          <p style={styles.value}>{dwellTime}</p>
        </div>
      </div>

      {/* CHARTS */}
      <div style={styles.charts}>
        <div style={styles.chartBox}>
          <h3>Occupancy Over Time</h3>
          <OccupancyChart />
        </div>

        <div style={styles.chartBox}>
          <h3>Visitor Demographics</h3>
          <DemographicsChart />
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "30px",
    backgroundColor: "#1f1f1f",
    minHeight: "100vh",
    color: "#fff",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    backgroundColor: "#2b2b2b",
    padding: "20px",
    borderRadius: "10px",
  },
  value: {
    fontSize: "28px",
    fontWeight: "bold",
    marginTop: "10px",
  },
  charts: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "20px",
    marginTop: "40px",
  },
  chartBox: {
    backgroundColor: "#2b2b2b",
    padding: "20px",
    borderRadius: "10px",
  },
  error: {
    color: "#ff6b6b",
    marginTop: "10px",
  },
};

export default Dashboard;
