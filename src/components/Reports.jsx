import { useEffect, useState } from "react";

function Reports() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/reports/daily")
      .then(res => res.json())
      .then(data => setReports(data));
  }, []);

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
    </div>
  );
}

export default Reports;