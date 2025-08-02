import React, { useEffect, useState } from 'react';
import ROSLIB from 'roslib';
import { Checkbox, List, ListItem, ListItemText, ListItemIcon } from '@mui/material';

function TopicList() {
  const [topics, setTopics] = useState([]);
  const [selected, setSelected] = useState({});

  useEffect(() => {
    const ros = new ROSLIB.Ros({
      url: 'ws://192.168.0.5:9090',
    });

    ros.on('connection', () => {
      console.log('🟢 Connected to rosbridge');

      ros.getTopics((result) => {
        const topicList = result.topics.map((name, index) => ({
          name,
          type: result.types[index],
        }));

        setTopics(topicList);
      });
    });

    ros.on('error', (err) => console.error('Connection error:', err));
    ros.on('close', () => console.warn('Disconnected from rosbridge'));

    return () => ros.close();
  }, []);

  const handleToggle = (topicName) => {
    setSelected((prev) => ({
      ...prev,
      [topicName]: !prev[topicName],
    }));
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>📋 ROS2 토픽 목록</h2>
      <List>
        {topics.map((topic) => (
          <ListItem key={topic.name} button onClick={() => handleToggle(topic.name)}>
            <ListItemIcon>
              <Checkbox
                edge="start"
                checked={!!selected[topic.name]}
                tabIndex={-1}
                disableRipple
              />
            </ListItemIcon>
            <ListItemText
              primary={topic.name}
              secondary={topic.type}
            />
          </ListItem>
        ))}
      </List>
    </div>
  );
}

export default TopicList;
