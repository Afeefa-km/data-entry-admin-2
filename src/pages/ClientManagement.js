import React, { useState } from 'react';
import { Table, Button, Input, Tag, Space, Typography, Card, Tooltip, Breadcrumb, Modal, Popconfirm, message, Form, InputNumber } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined, HomeOutlined, EyeOutlined, CheckCircleOutlined, StopOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import './ClientManagement.css';

const { Title, Text } = Typography;

export default function ClientManagement() {
    const navigate = useNavigate();
    const [clients, setClients] = useState([
        { key: 1, name: 'Tech Corp', email: 'contact@techcorp.com', contact: '9876543210', status: 'Registered', plan: 'Premium', projects: 12 },
        { key: 2, name: 'Global Solutions', email: 'info@global.com', contact: '9876543211', status: 'Pending', plan: 'Standard', projects: 8 },
        { key: 3, name: 'StartUp Inc', email: 'hello@startup.com', contact: '9876543212', status: 'Registered', plan: 'Basic', projects: 3 },
        { key: 4, name: 'Enterprise Ltd', email: 'support@enterprise.com', contact: '9876543213', status: 'Pending', plan: 'Enterprise', projects: 25 },
        { key: 5, name: 'Creative Studio', email: 'design@creative.com', contact: '9876543214', status: 'Registered', plan: 'Premium', projects: 7 },
    ]);

    const [searchText, setSearchText] = useState('');
    const [isActivateModalVisible, setIsActivateModalVisible] = useState(false);
    const [currentClient, setCurrentClient] = useState(null);
    const [activateForm] = Form.useForm();
    const [selectedStatusFilters, setSelectedStatusFilters] = useState(['Registered', 'Pending']);
    const [isRegisteredUserFiltered, setIsRegisteredUserFiltered] = useState(true);

    const deleteClient = (key) => {
        setClients(clients.filter(c => c.key !== key));
        message.success('Client deleted successfully');
    };

    const handleDeactivate = (key) => {
        setClients(clients.map(c => c.key === key ? { ...c, status: 'Pending' } : c));
        message.success('User deactivated successfully');
    };

    const handleTableChange = (_, filters) => {
        setSelectedStatusFilters(filters.status || []);
        if (filters.status && filters.status.length > 0) {
            if (filters.status.includes("Registered") && !filters.status.includes("Pending")) {
                setIsRegisteredUserFiltered(true);
            }

            else if (filters.status.includes("Pending") && !filters.status.includes("Registered")) {
                setIsRegisteredUserFiltered(false);
            }

            else {
                setIsRegisteredUserFiltered(false);
            }
        }
        else {
            setIsRegisteredUserFiltered(true);
        }
    };


    const handleActivateClick = (record) => {
        setCurrentClient(record);
        setIsActivateModalVisible(true);
    };

    const confirmActivate = (values) => {
        setClients(clients.map(c => c.key === currentClient.key ? { ...c, status: 'Registered' } : c));
        message.success('User activated successfully');
        setIsActivateModalVisible(false);
        activateForm.resetFields();
        setCurrentClient(null);
    };

    const defaultFilteredClients = clients.filter(c => {
        const matchSearch = searchText
            ? c.name.toLowerCase().includes(searchText.toLowerCase()) ||
            c.email.toLowerCase().includes(searchText.toLowerCase())
            : true;

        const matchStatus =
            selectedStatusFilters.length === 0
                ? true
                : selectedStatusFilters.includes(c.status);

        return matchSearch && matchStatus;
    });



    const columns = [
        {
            title: 'Client Name',
            dataIndex: 'name',
            key: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name),
            filteredValue: [searchText],
            onFilter: (value, record) =>
                record.name.toLowerCase().includes(value.toLowerCase()) ||
                record.email.toLowerCase().includes(value.toLowerCase())
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Contact',
            dataIndex: 'contact',
            key: 'contact',
        },
        {
            title: 'Plan',
            dataIndex: 'plan',
            key: 'plan',
            filters: [
                { text: 'Premium', value: 'Premium' },
                { text: 'Standard', value: 'Standard' },
                { text: 'Basic', value: 'Basic' },
                { text: 'Enterprise', value: 'Enterprise' },
            ],
            onFilter: (value, record) => record.plan === value,
        },
        {
            title: 'No. of Projects',
            dataIndex: 'projects',
            key: 'projects',
            sorter: (a, b) => a.projects - b.projects,
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                let color = status === 'Registered' ? 'green' : 'orange';
                return (<Tag color={color} key={status}> {status.toUpperCase()} </Tag>);
            },
            filters: [
                { text: 'Registered', value: 'Registered' },
                { text: 'Pending', value: 'Pending' },
            ],
            onFilter: (value, record) => record.status === value,
            filteredValue: selectedStatusFilters,
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="small">
                    <Tooltip title="View Allocated Projects">
                        <Button
                            type="primary"
                            ghost
                            size="small"
                            icon={<EyeOutlined />}
                            onClick={() => navigate(`/clients/${record.key}/allocated-projects`)}
                        >
                            View
                        </Button >
                    </Tooltip >

                    {
                        record.status === 'Registered' ? (
                            <Popconfirm
                                title="Deactivate User"
                                description="Are you sure you want to deactivate this user?"
                                onConfirm={() => handleDeactivate(record.key)}
                                okText="Yes"
                                cancelText="No"
                            >
                                <Button type="default" danger size="small" icon={<StopOutlined />}>
                                    Deactivate
                                </Button>
                            </Popconfirm>
                        ) : (
                            <Button
                                type="primary"
                                size="small"
                                icon={<CheckCircleOutlined />}
                                onClick={() => handleActivateClick(record)}
                                style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
                            >
                                Activate
                            </Button>
                        )
                    }

                    < Tooltip title="Edit" >
                        <Button type="text" icon={<EditOutlined />} />
                    </Tooltip >

                    <Popconfirm
                        title="Delete Client"
                        description="Are you sure you want to delete this client?"
                        onConfirm={() => deleteClient(record.key)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button
                            type="text"
                            danger
                            icon={<DeleteOutlined />}
                        />
                    </Popconfirm>
                </Space >
            ),
        },
    ];

    return (
        <div className="client-management p-6">
            <div className="mb-6">
                <Breadcrumb
                    items={[
                        {
                            href: '/dashboard',
                            title: <HomeOutlined />,
                        },
                        {
                            title: 'Client Management',
                        },
                    ]}
                />
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <div>
                    <Title level={2} style={{ marginBottom: 0 }}>Client Management</Title>
                    <Text type="secondary">Manage and organize your clients</Text>
                </div>
            </div>

            <Card bordered={false} className="shadow-sm">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                    <Input
                        placeholder="Search clients..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={e => setSearchText(e.target.value)}
                        style={{ width: 300 }}
                        allowClear
                    />

                    <Button type="primary" icon={<PlusOutlined />}>
                        Add Client
                    </Button>
                </div>

                <Table
                    columns={columns}
                    dataSource={defaultFilteredClients}
                    pagination={{ pageSize: 5 }}
                    onChange={handleTableChange}
                />
            </Card>

            <Modal
                title={`Activate User: ${currentClient?.name}`}
                open={isActivateModalVisible}
                onCancel={() => {
                    setIsActivateModalVisible(false);
                    activateForm.resetFields();
                    setCurrentClient(null);
                }}
                footer={null}
            >
                <Form
                    form={activateForm}
                    layout="vertical"
                    onFinish={confirmActivate}
                >
                    <Form.Item
                        name="amount"
                        label="Enter Amount"
                        rules={[{ required: true, message: 'Please enter amount' }]}
                    >
                        <InputNumber
                            style={{ width: '100%' }}
                            prefix="$"
                            placeholder="Enter activation amount"
                            min={0}
                        />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            Activate
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}

