import React, { useState } from 'react';
import { Table, Button, Input, Space, Typography, Card, Tooltip, Modal, Form, InputNumber, Breadcrumb, Popconfirm, message } from 'antd';
import { DeleteOutlined, PlusOutlined, SearchOutlined, EditOutlined, EyeOutlined, HomeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import './ProjectManagement.css';

const { Title, Text } = Typography;

export default function ProjectManagement() {
    const [projects, setProjects] = useState([
        { key: 1, projectId: 'PRJ-001', name: 'Data Entry Alpha', formCount: 150 },
        { key: 2, projectId: 'PRJ-002', name: 'Survey Beta', formCount: 85 },
        { key: 3, projectId: 'PRJ-003', name: 'Market Research', formCount: 200 },
        { key: 4, projectId: 'PRJ-004', name: 'Q4 Analysis', formCount: 120 },
        { key: 5, projectId: 'PRJ-005', name: 'Customer Feedback', formCount: 50 },
    ]);

    const [searchText, setSearchText] = useState('');
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm();
    const navigate = useNavigate();

    const deleteProject = (key) => {
        setProjects(projects.filter(p => p.key !== key));
        message.success('Project deleted successfully');
    };

    const handleAddProject = (values) => {
        const newProject = {
            key: projects.length + 1,
            projectId: `PRJ-${String(projects.length + 1).padStart(3, '0')}`, // Ensure PRJ-001, PRJ-002 format
            name: values.name,
            formCount: values.formCount,
        };
        setProjects([...projects, newProject]);
        setIsModalVisible(false);
        form.resetFields();
    };

    const columns = [
        {
            title: 'Project ID',
            dataIndex: 'projectId',
            key: 'projectId',
            sorter: (a, b) => a.projectId.localeCompare(b.projectId),
            filteredValue: [searchText],
            onFilter: (value, record) =>
                record.name.toLowerCase().includes(value.toLowerCase()) ||
                record.projectId.toLowerCase().includes(value.toLowerCase())
        },
        {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            sorter: (a, b) => a.name.localeCompare(b.name),
        },
        {
            title: 'Form Count',
            dataIndex: 'formCount',
            key: 'formCount',
            sorter: (a, b) => a.formCount - b.formCount,
        },
        {
            title: 'Form',
            key: 'form',
            render: (_, record) => (
                <Button
                    type="primary"
                    ghost
                    size="small"
                    icon={<EyeOutlined />}
                    onClick={() => navigate(`/projects/${record.projectId}/forms`)}
                >
                    View
                </Button>
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                    <Tooltip title="Edit">
                        <Button type="text" icon={<EditOutlined />} className="text-blue-600" />
                    </Tooltip>
                    <Popconfirm
                        title="Delete Project"
                        description="Are you sure you want to delete this project?"
                        onConfirm={() => deleteProject(record.key)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button
                            type="text"
                            danger
                            icon={<DeleteOutlined />}
                        />
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    return (
        <div className="project-management p-6">
            <div className="mb-6">
                <Breadcrumb
                    items={[
                        {
                            href: '/dashboard',
                            title: <HomeOutlined />,
                        },
                        {
                            title: 'Project Management',
                        },
                    ]}
                />
            </div>

            <div className="flex justify-between items-center mb-6">
                <div>
                    <Title level={2} style={{ marginBottom: 0 }}>Project Management</Title>
                    <Text type="secondary">Manage your projects and track progress</Text>
                </div>
            </div>

            <Card bordered={false} className="shadow-sm">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                    <Input
                        placeholder="Search projects..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={e => setSearchText(e.target.value)}
                        style={{ width: 300 }}
                        allowClear
                    />
                    <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalVisible(true)}>
                        Add Project
                    </Button>
                </div>

                <Table
                    columns={columns}
                    dataSource={projects}
                    pagination={{ pageSize: 9 }}
                />
            </Card>

            <Modal
                title="Create New Project"
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                footer={null}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleAddProject}
                >
                    <Form.Item
                        name="name"
                        label="Project Name"
                        rules={[{ required: true, message: 'Please enter project name' }]}
                    >
                        <Input placeholder="Enter project name" />
                    </Form.Item>
                    <Form.Item
                        name="formCount"
                        label="Form Count"
                        rules={[{ required: true, message: 'Please enter form count' }]}
                    >
                        <InputNumber min={0} style={{ width: '100%' }} placeholder="Enter form count" />
                    </Form.Item>
                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            Save Project
                        </Button>
                    </Form.Item>
                </Form>
            </Modal>
        </div>
    );
}