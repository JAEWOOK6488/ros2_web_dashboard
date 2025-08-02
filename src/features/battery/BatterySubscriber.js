import { useEffect } from 'react';
import ROSLIB from 'roslib';
import { useDispatch } from 'react-redux';
import { setVoltage } from './batterySlice';

function BatterySubscriber() {
  const dispatch = useDispatch();

  useEffect(() => {
    const ros = new ROSLIB.Ros({ url: 'ws://localhost:9090' });

    const listener = new ROSLIB.Topic({
      ros,
      name: '/battery_state', // ✅ 실제 퍼블리시 되는 토픽
      messageType: 'sensor_msgs/BatteryState', // ✅ 실제 메시지 타입
    });

    listener.subscribe((msg) => {
      dispatch(setVoltage(Number((msg.voltage).toFixed(1))));
    });

    return () => listener.unsubscribe();
  }, [dispatch]);

  return null;
}

export default BatterySubscriber;
