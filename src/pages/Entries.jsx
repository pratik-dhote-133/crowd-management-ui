import { useEffect, useState } from "react";
import { getEntries } from "../api/entriesApi";

function Entries() {
  const [entries, setEntries] = useState([]);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const data = await getEntries(page);
        setEntries(data.entries || []);
        setError("");
      } catch (err) {
        console.error("Entries API failed:",err);
        setError("Live data unavailable.showing demo data.");

        // MOCK FALLBACK (Demo Data)
        setEntries([
          {
            time: "10:30 AM",
            camera: "CAM-01",
            type: "Entry",
            gender: "Male",
            age: "25-34",
          },
          {
            time: "10:32 AM",
            camera: "CAM-02",
            type: "Exit",
            gender: "Female",
            age: "18-24",
          },
        ]);
      }
    };

    fetchEntries();
  }, [page]);

  return (
    <div style={styles.page}>
      <h1>Entries</h1>

      {error && <p style={styles.error}>{error}</p>}

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Time</th>
            <th style={styles.th}>Camera</th>
            <th style={styles.th}>Type</th>
            <th style={styles.th}>Gender</th>
            <th style={styles.th}>Age Group</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((e, idx) => (
            <tr key={idx}>
              <td style={styles.td}>{e.time}</td>
              <td style={styles.td}>{e.camera}</td>
              <td style={styles.td}>{e.type}</td>
              <td style={styles.td}>{e.gender}</td>
              <td style={styles.td}>{e.age}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div style={styles.pagination}>
        <button
          style={styles.button}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          Previous
        </button>

        <span>Page {page}</span>

        <button
          style={styles.button}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

/* ✅ STYLES MUST BE OUTSIDE COMPONENT */
const styles = {
  page: {
    padding: "30px",
    backgroundColor: "#1f1f1f",
    minHeight: "100vh",
    color: "#fff",
  },
  table: {
    width: "100%",
    marginTop: "20px",
    borderCollapse: "collapse",
    backgroundColor: "#2b2b2b",
    borderRadius: "10px",
    overflow: "hidden",
  },
  th: {
    textAlign: "left",
    padding: "12px",
    backgroundColor: "#333",
    fontWeight: "bold",
  },
  td: {
    padding: "12px",
    borderBottom: "1px solid #444",
  },
  pagination: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    alignItems: "center",
  },
  button: {
    padding: "6px 12px",
    backgroundColor: "#444",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  error: {
    color: "#ff6b6b",
  },
};

export default Entries;
