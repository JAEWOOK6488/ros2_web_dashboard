import React from 'react';
import { AppBar, Toolbar, Button } from '@mui/material';
import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Button color="inherit" component={Link} to="/">홈</Button>
        <Button color="inherit" component={Link} to="/status">상태</Button>
        <Button color="inherit" component={Link} to="/settings">설정</Button>
        <Button color="inherit" component={Link} to="/send-string">메시지</Button>
      </Toolbar>
    </AppBar>
  );
}

export default NavBar;
