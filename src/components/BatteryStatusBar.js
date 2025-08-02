import { useEffect } from 'react';
import ROSLIB from 'roslib';
import { useDispatch } from 'react-redux';
import { setVoltage } from '../features/battery/batterySlice';

function BatterySubscriber() {
  const dispatch = useDispatch();

  useEffect(() => {
    const ros = new ROSLIB.Ros({ url: 'ws://localhost:9090' });

    const listener = new ROSLIB.Topic({
      ros,
      name: '/battery_voltage',
      messageType: 'std_msgs/Float32',
    });

    listener.subscribe((msg) => {
      dispatch(setVoltage(msg.data));
    });

    return () => listener.unsubscribe();
  }, [dispatch]);

  return null; // UI가 필요 없으면 return null
}

export default BatterySubscriber;
