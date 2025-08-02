# ros2_web_dashboard
웹 인터페이스에서 ROS2 데이터 송수신 해보기

### Install
```
sudo apt install ros-humble-rosbridge-server
```
```
cd ros2_web_dashboard && npm install
```

### Quick Start
```
cd ros2_web_dashboard
```
```
ros2 launch rosbridge_server rosbridge_websocket_launch.xml
```
```
npm start
```