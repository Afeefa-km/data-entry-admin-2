import React, { useState } from 'react';
import { Table, Button, Input, Tag, Space, Typography, Card, Breadcrumb, message } from 'antd';
import { HomeOutlined, SearchOutlined, ReloadOutlined, ExportOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

export default function AllAllocatedProjects() {
    const [searchText, setSearchText] = useState('');

    // Dummy Data
    const [allocatedProjects] = useState([
        { key: 1, projectRefId: 'PRJ-001', status: 'Active', allocatedOn: '2023-10-01 10:30 AM', client: 'Tech Corp' },
        { key: 2, projectRefId: 'PRJ-002', status: 'Timeout', allocatedOn: '2023-09-15 02:15 PM', client: 'Global Solutions' },
        { key: 3, projectRefId: 'PRJ-003', status: 'Active', allocatedOn: '2023-11-05 09:00 AM', client: 'StartUp Inc' },
        { key: 4, projectRefId: 'PRJ-004', status: 'Completed', allocatedOn: '2023-08-20 04:45 PM', client: 'Tech Corp' },
        { key: 5, projectRefId: 'PRJ-005', status: 'Active', allocatedOn: '2023-11-10 11:20 AM', client: 'Creative Studio' },
    ]);

    const handleExport = () => {
        message.success('Exporting data...');
    };

    const handleReset = () => {
        setSearchText('');
        message.info('Filters reset');
    };

    const columns = [
        {
            title: 'Project Reference ID',
            dataIndex: 'projectRefId',
            key: 'projectRefId',
            filteredValue: [searchText],
            onFilter: (value, record) =>
                record.projectRefId.toLowerCase().includes(value.toLowerCase()) ||
                record.client.toLowerCase().includes(value.toLowerCase())
        },
        {
            title: 'Client',
            dataIndex: 'client',
            key: 'client',
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                let color = 'default';
                if (status === 'Active') color = 'green';
                if (status === 'Timeout') color = 'red';
                if (status === 'Completed') color = 'blue';
                return <Tag color={color}>{status.toUpperCase()}</Tag>;
            }
        },
        {
            title: 'Allocated On',
            dataIndex: 'allocatedOn',
            key: 'allocatedOn',
        },
        {
            title: 'Actions',
            key: 'actions',
            render: () => (
                <Space>
                    <Button icon={<ExportOutlined />} onClick={handleExport}>Export</Button>
                    <Button icon={<ReloadOutlined />} onClick={handleReset}>Reset</Button>
                </Space>
            ),
        },
    ];

    return (
        <div className="p-6">
            <div className="mb-6">
                <Breadcrumb
                    items={[
                        {
                            href: '/dashboard',
                            title: <HomeOutlined />,
                        },
                        {
                            href: '/clients',
                            title: 'Client Management',
                        },
                        {
                            title: 'Allocated Projects',
                        },
                    ]}
                />
            </div>

            <div className="flex justify-between items-center mb-6">
                <div>
                    <Title level={2} style={{ marginBottom: 0 }}>Allocated Projects</Title>
                    <Text type="secondary">View all allocated projects across clients</Text>
                </div>
            </div>

            <Card bordered={false} className="shadow-sm">
                <div className="flex justify-between items-center mb-4">
                    <Input
                        placeholder="Search by Project ID or Client..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={e => setSearchText(e.target.value)}
                        style={{ width: 300 }}
                        allowClear
                    />
                </div>

                <Table
                    columns={columns}
                    dataSource={allocatedProjects}
                    pagination={{ pageSize: 10 }}
                />
            </Card>
        </div>
    );
}
