import React, { useState, useEffect, useMemo } from 'react';
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  ScatterController,
} from 'chart.js';
import { Scatter } from 'react-chartjs-2';

ChartJS.register(LinearScale, PointElement, LineElement, Tooltip, Legend, ScatterController);

const Playground: React.FC = () => {
  const [k, setK] = useState(3);
  const [points, setPoints] = useState<{ x: number; y: number }[]>([]);

  // Generate random data points once
  useEffect(() => {
    const newPoints = Array.from({ length: 50 }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
    }));
    setPoints(newPoints);
  }, []);

  // Simple K-Means simulation
  const clusteredData = useMemo(() => {
    if (points.length === 0) return [];

    // Initialize centroids (fixed for deterministic demo)
    const centroids = Array.from({ length: k }, (_, i) => ({
      x: 20 + (i * 80) / (k - 1 || 1),
      y: 20 + (i * 80) / (k - 1 || 1),
      id: i,
    }));

    // Assign points to nearest centroid
    const clusters = Array.from({ length: k }, () => [] as { x: number; y: number }[]);
    
    points.forEach((p) => {
      let minDist = Infinity;
      let clusterIdx = 0;
      centroids.forEach((c, idx) => {
        const dist = Math.sqrt(Math.pow(p.x - c.x, 2) + Math.pow(p.y - c.y, 2));
        if (dist < minDist) {
          minDist = dist;
          clusterIdx = idx;
        }
      });
      clusters[clusterIdx].push(p);
    });

    return clusters.map((c, i) => ({
      label: `Cluster ${i + 1}`,
      data: c,
      backgroundColor: `hsla(${i * (360 / k)}, 70%, 50%, 0.6)`,
      pointRadius: 6,
      pointHoverRadius: 8,
    }));
  }, [points, k]);

  const chartData = {
    datasets: clusteredData,
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: { min: 0, max: 100, grid: { color: 'rgba(255,255,255,0.05)' } },
      y: { min: 0, max: 100, grid: { color: 'rgba(255,255,255,0.05)' } },
    },
    plugins: {
      legend: { display: false },
    },
  };

  return (
    <section id="playground" className="py-24">
      <div className="section-container">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Interactive <span className="gradient-text">Playground</span></h2>
          <p className="text-blue-600 dark:text-blue-400">
            Experiment with K-Means Clustering live. Adjust the number of clusters and watch the data points adapt.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 p-8 rounded-3xl glass border border-primary/20">
            <h3 className="text-xl font-bold mb-6">Controls</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Number of Clusters (K): {k}</label>
                <input
                  type="range"
                  min="2"
                  max="6"
                  value={k}
                  onChange={(e) => setK(parseInt(e.target.value))}
                  className="w-full h-2 bg-blue-200 dark:bg-blue-700 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
              
              <div className="p-4 rounded-xl bg-primary/5 text-sm text-blue-600 dark:text-blue-400 border border-primary/10">
                <p className="font-semibold mb-1 text-primary">How it works:</p>
                K-Means groups data points into "K" clusters. When you change K, the algorithm re-calculates the nearest center for every point.
              </div>

              <button 
                onClick={() => setPoints(Array.from({ length: 50 }, () => ({ x: Math.random() * 100, y: Math.random() * 100 })))}
                className="w-full btn-primary !py-2 text-sm"
              >
                Regenerate Data
              </button>
            </div>
          </div>

          <div className="lg:col-span-3 h-[500px] p-8 rounded-3xl glass border border-primary/10 relative">
            <Scatter data={chartData} options={options} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Playground;
