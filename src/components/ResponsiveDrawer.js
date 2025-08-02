import React, { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  IconButton,
  AppBar,
  Toolbar,
  Typography,
  Box,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from 'react-router-dom';

const drawerWidth = 240;

function ResponsiveDrawer() {
  const [open, setOpen] = useState(false);

  const handleDrawerToggle = () => setOpen(!open);

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ width: drawerWidth }}>
      <List>
        {[
          { text: '홈', path: '/' },
          { text: '상태', path: '/status' },
          { text: '설정', path: '/settings' },
          { text: '메시지', path: '/send-string' },
          { text: '파일', path: '/record' },
        ].map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton component={Link} to={item.path}>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0} // 그림자 제거
        sx={{
          backgroundColor: 'transparent', // 배경 투명
          boxShadow: 'none',              // 그림자 제거 (보장)
        }}
      >
        <Toolbar>
        <IconButton
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 2, color: 'black' }} // 아이콘 색을 검정으로 지정
        >
          <MenuIcon />
        </IconButton>
        </Toolbar>
      </AppBar>

      {/* Drawer for temporary (toggleable) menu */}
      <Drawer
        variant="temporary"
        open={open}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }} // 모바일 성능 최적화
      >
        {drawer}
      </Drawer>
    </>
  );
}

export default ResponsiveDrawer;
