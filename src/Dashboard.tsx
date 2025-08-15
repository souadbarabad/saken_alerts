import React, { useEffect, useRef, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Chart from "chart.js/auto";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const Dashboard: React.FC = () => {
  const [signalements, setSignalements] = useState<any[]>([]);
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstance = React.useRef<Chart | null>(null);
  const mapRef = useRef<L.Map | null>(null);

  // 1️⃣ Charger les données depuis l'API
  useEffect(() => {
    fetch("http://localhost:5000/api/signalements")
      .then((res) => res.json())
      .then((data) => {
        console.log("Signalements API :", data);
        setSignalements(data);
      })
      .catch((err) => console.error("Erreur lors du fetch :", err));
  }, []);

  // 2️⃣ Statistiques
  useEffect(() => {
    const stats: Record<string, number> = {};
    signalements.forEach((s) => {
      stats[s.types_problemes] = (stats[s.types_problemes] || 0) + 1;
    });

    const statsList = document.getElementById("statsList");
    if (statsList) {
      statsList.innerHTML = "";
      for (const [type, count] of Object.entries(stats)) {
        const li = document.createElement("li");
        li.className =
          "list-group-item d-flex justify-content-between align-items-center";
        li.textContent = type;
        const span = document.createElement("span");
        span.className = "badge bg-success rounded-pill";
        span.textContent = count.toString();
        li.appendChild(span);
        statsList.appendChild(li);
      }
    }
  }, [signalements]);

  // 3️⃣ Graphique Chart.js
  useEffect(() => {
    const countsByDate: Record<string, number> = {};
    signalements.forEach((s) => {
      const dateObj = new Date(s.date_signalement);
      if (!isNaN(dateObj.getTime())) {
        const dateStr = dateObj.toISOString().split("T")[0];
        countsByDate[dateStr] = (countsByDate[dateStr] || 0) + 1;
      }
    });
    

    const dates = Object.keys(countsByDate).sort();
    const counts = dates.map((date) => countsByDate[date]);

    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    if (chartRef.current) {
      chartInstance.current = new Chart(chartRef.current, {
        type: "line",
        data: {
          labels: dates,
          datasets: [
            {
              label: "Signalements",
              data: counts,
              borderColor: "#198754",
              backgroundColor: "#198754",
              tension: 0.3,
            },
          ],
        },
        options: {
          responsive: true,
          scales: { y: { beginAtZero: true, precision: 0 } },
        },
      });
    }
  }, [signalements]);

  // 4️⃣ Carte Leaflet
  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.remove();
    }

    mapRef.current = L.map("map").setView([33.5731, -7.5898], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
      maxZoom: 18,
    }).addTo(mapRef.current);

    signalements.forEach((s) => {
      if (s.lat && s.lng) {
        const marker = L.marker([s.lat, s.lng]).addTo(mapRef.current!);
        marker.bindPopup(`<b>${s.types_problemes}</b><br>${s.description}`);
      }
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [signalements]);

  return (
    <div className="bg-light min-vh-100">
      {/* ... (même HTML que ton code) */}
      <div className="container py-5">
        <h1 className="mb-4 text-success">Dashboard des Signalements</h1>

        {/* Stats */}
        <div className="row mb-4">
          <div className="col-md-6">
            <div className="card shadow-sm w-100">
              <div className="card-header bg-success text-white">
                Nombre de signalements par type
              </div>
              <div className="card-body">
                <ul id="statsList" className="list-group"></ul>
              </div>
            </div>
          </div>

          {/* Graph */}
          <div className="col-md-6">
            <div className="card shadow-sm w-100">
              <div className="card-header bg-success text-white">
                Tendances des signalements
              </div>
              <div className="card-body">
                <canvas ref={chartRef} height={150}></canvas>
              </div>
            </div>
          </div>
        </div>

        {/* Tableau */}
        <table className="table table-bordered">
          <thead className="table-success">
            <tr>
              <th>#</th>
              <th>Nom</th>
              <th>Description</th>
              <th>Type</th>
            </tr>
          </thead>
          <tbody>
            {signalements.map((item, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{item.nom}</td>
                <td>{item.description}</td>
                <td>{item.types_problemes}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Carte */}
        <div id="map" style={{ height: "400px" }}></div>
      </div>
    </div>
  );
};

export default Dashboard;
