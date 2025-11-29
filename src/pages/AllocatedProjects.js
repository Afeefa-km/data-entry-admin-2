import React, { useState } from 'react';
import { Table, Button, Typography, Card, Breadcrumb, Modal, Form, Select, Tag, message, Input } from 'antd';
import { HomeOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { useParams, Link } from 'react-router-dom';

const { Title, Text } = Typography;
const { Option } = Select;

export default function AllocatedProjects() {
    const [searchText, setSearchText] = useState('');
    const { clientId } = useParams();
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm();

    // Dummy Client Data (In a real app, fetch this based on clientId)
    const clientDetails = {
        name: 'Tech Corp',
        email: 'contact@techcorp.com',
        plan: 'Premium'
    };

    const [allocatedProjects, setAllocatedProjects] = useState([
        { key: 1, projectRefId: 'PRJ-001', status: 'Active', allocatedOn: '2023-10-01' },
        { key: 2, projectRefId: 'PRJ-005', status: 'Timeout', allocatedOn: '2023-09-15' },
    ]);

    // Dummy Available Projects for Dropdown
    const availableProjects = [
        { id: 'PRJ-002', name: 'Survey Beta' },
        { id: 'PRJ-003', name: 'Market Research' },
        { id: 'PRJ-004', name: 'Q4 Analysis' },
    ];

    const handleAllocate = (values) => {
        const newAllocations = values.projects.map((projId, index) => ({
            key: allocatedProjects.length + index + 1,
            projectRefId: projId,
            status: 'Active',
            allocatedOn: new Date().toISOString().split('T')[0],
        }));

        setAllocatedProjects([...allocatedProjects, ...newAllocations]);
        message.success('Projects allocated successfully');
        setIsModalVisible(false);
        form.resetFields();
    };

    const midnightBlueHeading = (text) => (
        <span style={{ color: 'midnightblue', fontWeight: 600 }}>{text}</span>
    );

    const columns = [
        {
            title: midnightBlueHeading('Project Reference ID'),
            dataIndex: 'projectRefId',
            key: 'projectRefId',
            width: '20%',
        },
        {
            title: midnightBlueHeading('Status'),
            dataIndex: 'status',
            key: 'status',
            render: (status) => {
                let color = status === 'Active' ? 'green' : 'red';
                return <Tag color={color}>{status.toUpperCase()}</Tag>;
            }
        },
        {
            title: midnightBlueHeading('Allocated On'),
            dataIndex: 'allocatedOn',
            key: 'allocatedOn',
        },
    ];

    const filteredProjects = allocatedProjects.filter(p =>
        p.projectRefId.toLowerCase().includes(searchText.toLowerCase())
    );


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
                    <div style={{ marginTop: 8 }}>
                        <Text strong>Client: </Text> <Text style={{ color: '#5958c5' }}>{clientDetails.name}</Text>
                        <span style={{ margin: '0 16px', color: '#d9d9d9' }}>|</span>
                        <Text strong>Email: </Text> <Text style={{ color: '#5958c5' }}>{clientDetails.email}</Text>
                        <span style={{ margin: '0 16px', color: '#d9d9d9' }}>|</span>
                        <Text strong>Plan: </Text> <Tag color="blue">{clientDetails.plan}</Tag>
                    </div>
                </div>
            </div>

            <Card bordered={false} className="shadow-sm">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <Input
                        placeholder="Search allocated projects..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={e => setSearchText(e.target.value)}
                        style={{ width: 300 }}
                        allowClear
                    />
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalVisible(true)}>
                        Allocate Project
                    </Button>
                </div>

                <Table
                    columns={columns}
                    dataSource={filteredProjects}
                    pagination={{ pageSize: 9 }}
                />
            </Card>

            <Modal
                title="Allocate Projects"
                open={isModalVisible}
                onCancel={() => {
                    setIsModalVisible(false);
                    form.resetFields();
                }}
                footer={null}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleAllocate}
                >
                    <Form.Item
                        name="projects"
                        label="Select Projects"
                        rules={[{ required: true, message: 'Please select at least one project' }]}
                    >
                        <Select
                            mode="multiple"
                            placeholder="Select projects to allocate"
                            style={{ width: '100%' }}
                        >
                            {availableProjects.map(p => (
                                <Option key={p.id} value={p.id}>{p.id} - {p.name}</Option>
                            ))}
                        </Select>
                    </Form.Item>
                    <Form.Item>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <Button type="primary" htmlType="submit">
                                Allocate
                            </Button>
                        </div>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}
