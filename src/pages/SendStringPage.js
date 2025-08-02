import React, { useState, useEffect, useRef } from 'react';
import ros from '../services/ros';
import ROSLIB from 'roslib';

const topic = new ROSLIB.Topic({
  ros: ros,
  name: '/hello_string',
  messageType: 'std_msgs/String',
});

function SendString() {
  const [isPublishing, setIsPublishing] = useState(false);
  const intervalRef = useRef(null);

  const startPublishing = () => {
    if (!intervalRef.current) {
      intervalRef.current = setInterval(() => {
        const message = new ROSLIB.Message({ data: 'Hello ROS2 from Web!' });
        topic.publish(message);
      }, 1000);
      setIsPublishing(true);
    }
  };

  const stopPublishing = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      setIsPublishing(false);
    }
  };

  // 컴포넌트 언마운트 시 정리
  useEffect(() => {
    return () => stopPublishing();
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h2>ROS Publisher Page</h2>
      <button onClick={isPublishing ? stopPublishing : startPublishing}>
        {isPublishing ? '중지하기' : '시작하기'}
      </button>
      <p>{isPublishing ? 'ROS로 1초마다 메시지를 보내는 중입니다.' : '멈춤 상태입니다.'}</p>
    </div>
  );
}

export default SendString;
