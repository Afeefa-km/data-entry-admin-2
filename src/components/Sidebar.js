import React, { useState, useEffect } from 'react';
import { Layout, Menu, Button } from 'antd';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    TeamOutlined,
    ProjectOutlined,
    LogoutOutlined,
    DashboardOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    FileTextOutlined
} from '@ant-design/icons';
import './Sidebar.css';

const { Sider } = Layout;

export default function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const [openKeys, setOpenKeys] = useState(['project-management', 'client-management']);
    const navigate = useNavigate();
    const location = useLocation();

    // Map location.pathname to menu keys
    const getSelectedKey = () => {
        const path = location.pathname;
        if (path === '/' || path === '/dashboard') return 'dashboard';
        if (path.startsWith('/projects')) return 'manage-project';
        if (path === '/all-allocated-projects') return 'all-allocated-projects';
        if (path.startsWith('/clients')) return 'manage-client';
        return 'dashboard';
    };

    // Auto-expand menus based on current path
    useEffect(() => {
        const path = location.pathname;
        if (path.startsWith('/projects')) {
            if (!openKeys.includes('project-management')) {
                setOpenKeys(prev => [...prev, 'project-management']);
            }
        } else if (path.startsWith('/clients') || path === '/all-allocated-projects') {
            if (!openKeys.includes('client-management')) {
                setOpenKeys(prev => [...prev, 'client-management']);
            }
        }
    }, [location.pathname]);

    const onOpenChange = (keys) => {
        setOpenKeys(keys);
    };

    const items = [
        {
            key: 'dashboard',
            icon: <DashboardOutlined />,
            label: 'Dashboard',
            onClick: () => navigate('/dashboard')
        },
        {
            key: 'project-management',
            icon: <ProjectOutlined />,
            label: 'Project Management',
            children: [
                {
                    key: 'manage-project',
                    label: 'Manage Project',
                    onClick: () => navigate('/projects')
                }
            ]
        },
        {
            key: 'client-management',
            icon: <TeamOutlined />,
            label: 'Client Management',
            children: [
                {
                    key: 'manage-client',
                    label: 'Manage Client',
                    onClick: () => navigate('/clients')
                },
                {
                    key: 'all-allocated-projects',
                    label: 'Allocated Projects',
                    icon: <FileTextOutlined />,
                    onClick: () => navigate('/all-allocated-projects')
                }
            ]
        }
    ];

    return (
        <Sider
            trigger={null}
            collapsible
            collapsed={collapsed}
            width={260}
            className="sidebar-container"
            theme="dark"
        >
            <div className="sidebar-content">
                <div style={{
                    height: '64px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: collapsed ? 'center' : 'space-between',
                    padding: '0 16px',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                    {!collapsed && <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#fff' }}>Data Entry</span>}
                    <Button
                        type="text"
                        icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={() => setCollapsed(!collapsed)}
                        style={{ fontSize: '16px', width: 32, height: 32, color: '#fff' }}
                    />
                </div>

                <Menu
                    mode="inline"
                    theme="dark"
                    selectedKeys={[getSelectedKey()]}
                    openKeys={openKeys}
                    onOpenChange={onOpenChange}
                    items={items}
                    className="sidebar-menu"
                    style={{ marginTop: '10px' }}
                />

                <div className="logout-container">
                    <Button
                        type="text"
                        icon={<LogoutOutlined />}
                        block
                        className="logout-btn"
                        onClick={() => navigate('/login')}
                        style={{ color: '#fff' }}
                    >
                        {!collapsed && 'Logout'}
                    </Button>
                </div>
            </div>
        </Sider>
    );
}