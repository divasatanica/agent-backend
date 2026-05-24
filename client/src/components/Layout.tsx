import { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Toolbar,
  Typography,
  Divider,
} from '@mui/material';
import {
  RssFeed as RssIcon,
  List as ListIcon,
  Add as AddIcon,
  ExpandLess,
  ExpandMore,
} from '@mui/icons-material';

const DRAWER_WIDTH = 240;

const menuItems = [
  {
    label: 'RSS 订阅管理',
    icon: <RssIcon />,
    children: [
      { label: '订阅列表', path: '/', icon: <ListIcon /> },
      { label: '新建订阅', path: '/new', icon: <AddIcon /> },
    ],
  },
];

export function Layout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    'RSS 订阅管理': true,
  });

  const toggleGroup = (label: string) => {
    setOpenGroups((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: DRAWER_WIDTH,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            boxSizing: 'border-box',
          },
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap>
            Agent 管理后台
          </Typography>
        </Toolbar>
        <Divider />
        <List component="nav" sx={{ pt: 1 }}>
          {menuItems.map((group) => (
            <Box key={group.label}>
              <ListItemButton onClick={() => toggleGroup(group.label)}>
                <ListItemIcon>{group.icon}</ListItemIcon>
                <ListItemText primary={group.label} />
                {openGroups[group.label] ? <ExpandLess /> : <ExpandMore />}
              </ListItemButton>
              <Collapse in={openGroups[group.label]} timeout="auto">
                <List component="div" disablePadding>
                  {group.children.map((item) => (
                    <ListItemButton
                      key={item.path}
                      selected={pathname === item.path}
                      onClick={() => navigate(item.path)}
                      sx={{ pl: 4 }}
                    >
                      <ListItemIcon>{item.icon}</ListItemIcon>
                      <ListItemText primary={item.label} />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            </Box>
          ))}
        </List>
      </Drawer>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          bgcolor: '#f5f5f5',
          minHeight: '100vh',
        }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}
