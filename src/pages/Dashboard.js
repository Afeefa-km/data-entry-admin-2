import React from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import { ProjectOutlined, TeamOutlined, FileTextOutlined, CheckCircleOutlined } from '@ant-design/icons';

export default function Dashboard() {
    return (
        <div style={{ padding: '24px' }}>
            <h1 style={{ fontSize: '24px', marginBottom: '24px', fontWeight: '600', color: '#1f2937' }}>Dashboard</h1>

            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} md={6}>
                    <Card bordered={false} style={{ borderRadius: '8px', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
                        <Statistic
                            title="Total Projects"
                            value={12}
                            prefix={<ProjectOutlined style={{ color: '#3b82f6' }} />}
                            valueStyle={{ color: '#1f2937', fontWeight: 'bold' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Card bordered={false} style={{ borderRadius: '8px', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
                        <Statistic
                            title="Total Clients"
                            value={25}
                            prefix={<TeamOutlined style={{ color: '#10b981' }} />}
                            valueStyle={{ color: '#1f2937', fontWeight: 'bold' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Card bordered={false} style={{ borderRadius: '8px', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
                        <Statistic
                            title="Active Forms"
                            value={150}
                            prefix={<FileTextOutlined style={{ color: '#f59e0b' }} />}
                            valueStyle={{ color: '#1f2937', fontWeight: 'bold' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} md={6}>
                    <Card bordered={false} style={{ borderRadius: '8px', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}>
                        <Statistic
                            title="Completed Tasks"
                            value={89}
                            prefix={<CheckCircleOutlined style={{ color: '#8b5cf6' }} />}
                            valueStyle={{ color: '#1f2937', fontWeight: 'bold' }}
                        />
                    </Card>
                </Col>
            </Row>

            <div style={{ marginTop: '24px', background: '#fff', padding: '24px', borderRadius: '8px', minHeight: '300px' }}>
                <h2 style={{ fontSize: '18px', marginBottom: '16px', fontWeight: '500' }}>Recent Activity</h2>
                <p style={{ color: '#6b7280' }}>No recent activity to display.</p>
            </div>
        </div>
    );
}
