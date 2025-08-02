import React, { useEffect, useState } from 'react';
import ROSLIB from 'roslib';
import ros from '../services/ros';
import BatteryChart from '../components/BatteryChart';

function BatteryStatusPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const listener = new ROSLIB.Topic({
      ros,
      name: '/battery_state',
      messageType: 'sensor_msgs/msg/BatteryState',
    });

    listener.subscribe((msg) => {
      setData((prev) => [
        ...prev.slice(-30),
        { x: new Date().toISOString(), y: msg.voltage },
      ]);
    });

    return () => listener.unsubscribe();
  }, []);

  return (
    <div style={{ padding: '1rem' }}>
      <h2>🔋 배터리 전압 변화</h2>
      <BatteryChart data={data} />
    </div>
  );
}

export default BatteryStatusPage;
