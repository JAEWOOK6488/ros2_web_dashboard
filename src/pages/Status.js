import React, { useEffect, useState } from 'react';
import ros from '../services/ros';
import ROSLIB from 'roslib';

function Status() {
  const [battery, setBattery] = useState(null);

  useEffect(() => {
    // 배터리 상태 구독자 만들기
    const batteryListener = new ROSLIB.Topic({
      ros: ros,
      name: '/battery_state',
      messageType: 'sensor_msgs/msg/BatteryState',
    });

    batteryListener.subscribe((message) => {
      setBattery((message.percentage * 100).toFixed(1));  // 퍼센트로 변환
    });

    return () => {
      batteryListener.unsubscribe(); // 컴포넌트 언마운트 시 정리
    };
  }, []);

  return (
    <div style={{ padding: '1rem' }}>
      <h1>🔋 배터리 상태</h1>
      {battery !== null ? (
        <p>현재 배터리: {battery}%</p>
      ) : (
        <p>배터리 정보를 기다리는 중...</p>
      )}
    </div>
  );
}

export default Status;
