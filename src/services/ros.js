import ROSLIB from 'roslib';

const ros = new ROSLIB.Ros({
  url: 'ws://192.168.0.5:9090',  // rosbridge websocket 포트
});

ros.on('connection', () => {
  console.log('✅ Connected to ROS');
});

ros.on('error', (err) => {
  console.error('❌ ROS connection error:', err);
});

ros.on('close', () => {
  console.warn('🔌 ROS connection closed');
});

export default ros;
