import { useEffect, useState } from "react";

// 🔥 LIVE API
const API =
  window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : "https://bikaner2.onrender.com";

function Reports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await fetch(`${API}/orders`);
    const data = await res.json();

    // ✅ GROUP BY DATE
    const grouped = {};

    data.forEach((o) => {
      const day = new Date(o.date).toLocaleDateString();

      if (!grouped[day]) {
        grouped[day] = {
          day,
          total_orders: 0,
          total_revenue: 0,
          total_gst: 0,
        };
      }

      grouped[day].total_orders += 1;
      grouped[day].total_revenue += o.total;
      grouped[day].total_gst += o.total * 0.05;
    });

    setReports(Object.values(grouped));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Daily Reports</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Date</th>
            <th>Orders</th>
            <th>Revenue</th>
            <th>GST</th>
          </tr>
        </thead>

        <tbody>
          {reports.map((r, i) => (
            <tr key={i}>
              <td>{r.day}</td>
              <td>{r.total_orders}</td>
              <td>₹{r.total_revenue}</td>
              <td>₹{r.total_gst}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {reports.length === 0 && <p>No Data Found</p>}
    </div>
  );
}

export default Reports;