import React from 'react';
import useStocks from '../hooks/useStocks';
import { Pie, Bar } from 'react-chartjs-2';

export default function Analytics() {
  const { stocks } = useStocks();

  const prefBuckets = {
    high: stocks.filter(s => (s.preferredScore ?? 0) >= 66).length,
    mod: stocks.filter(s => (s.preferredScore ?? 0) >= 33 && (s.preferredScore ?? 0) < 66).length,
    low: stocks.filter(s => (s.preferredScore ?? 0) < 33).length,
  };

  const pieData = {
    labels: ['Highly Preferred', 'Moderately Preferred', 'Low Preferred'],
    datasets: [{
      data: [prefBuckets.high, prefBuckets.mod, prefBuckets.low],
      backgroundColor: ['#10b981','#3b82f6','#ef4444']
    }]
  };

  const barData = {
    labels: stocks.map(s => s.name),
    datasets: [
      {
        label: 'Quantity',
        data: stocks.map(s => s.quantity),
        backgroundColor: 'rgba(59,130,246,0.6)'
      },
      {
        label: 'Weekly Sales',
        data: stocks.map(s => s.weeklySales ?? 0),
        backgroundColor: 'rgba(16,185,129,0.6)'
      }
    ]
  };

  return (
    <div>
      <h2 style={{marginTop:0}}>Analytics</h2>

      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:16}}>
        <div style={{background:'#fff', padding:12, borderRadius:12}}>
          <h4 className="small">Preference Chart</h4>
          <Pie data={pieData} />
        </div>

        <div style={{background:'#fff', padding:12, borderRadius:12}}>
          <h4 className="small">Stock vs Weekly Sales</h4>
          <Bar data={barData} />
        </div>
      </div>
    </div>
  );
}
