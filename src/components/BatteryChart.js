// src/components/BatteryChart.js
import React from 'react';
import Plot from 'react-plotly.js';

function BatteryChart({ data }) {
  return (
    <Plot
      data={[
        {
          x: data.map((d) => d.x),
          y: data.map((d) => d.y),
          type: 'scatter',
          mode: 'lines+markers',
          marker: { color: 'green' },
        },
      ]}
      layout={{
        width: 720,
        height: 400,
        title: 'Battery Voltage Over Time (V)',
        xaxis: { title: 'Time' },
        yaxis: { title: 'Voltage (V)', range: [0, 20] },
      }}
    />
  );
}

export default BatteryChart;
