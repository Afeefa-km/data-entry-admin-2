import React, { useState } from 'react';
import { Table, Button, Input, Space, Typography, Card, Tooltip, Modal, Form, Breadcrumb, message } from 'antd';
import { DeleteOutlined, PlusOutlined, EditOutlined, HomeOutlined } from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;

export default function FormManagement() {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const [forms, setForms] = useState([
        { key: 1, number: 1, formData: 'Sample Form Data 1', project: projectId || 'Unknown' },
        { key: 2, number: 2, formData: 'Sample Form Data 2', project: projectId || 'Unknown' },
    ]);

    const [isModalVisible, setIsModalVisible] = useState(false);
    const [form] = Form.useForm();

    const handleDelete = (key) => {
        setForms(forms.filter(f => f.key !== key));
    };

    const handleAddForm = (values, action) => {
        const newForm = {
            key: forms.length + 1,
            number: forms.length + 1,
            formData: values.formData,
            project: projectId || 'Unknown',
        };

        setForms([...forms, newForm]);

        if (action === "save") {
            message.success("Form saved successfully!");
            form.resetFields();
            setIsModalVisible(false);
        }

        if (action === "continue") {
            message.success("Form saved. You can continue adding.");
            form.resetFields();
        }
    };


    const columns = [
        {
            title: 'Number',
            dataIndex: 'number',
            key: 'number',
            sorter: (a, b) => a.number - b.number,
            width: 50,
        },
        {
            title: 'Form Data',
            dataIndex: 'formData',
            key: 'formData',
        },
        {
            title: 'Project',
            dataIndex: 'project',
            key: 'project',
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space size="middle">
                    <Tooltip title="Edit">
                        <Button type="text" icon={<EditOutlined />} className="text-blue-600" />
                    </Tooltip>
                    <Tooltip title="Delete">
                        <Button
                            type="text"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() => handleDelete(record.key)}
                        />
                    </Tooltip>
                </Space>
            ),
        },
    ];

    return (
        <div className="form-management p-6">
            <div className="mb-6">
                <Breadcrumb
                    items={[
                        {
                            href: '/dashboard',
                            title: <HomeOutlined />,
                        },
                        {
                            href: '/projects',
                            title: 'Project Management',
                        },
                        {
                            title: 'Forms',
                        },
                    ]}
                />
            </div>

            <div className="flex justify-between items-center mb-6">
                <div>
                    <Title level={2} style={{ marginBottom: 0 }}>Form Management</Title>
                    <Text type="secondary">Manage forms for project {projectId}</Text>
                </div>
            </div>

            <Card bordered={false} className="shadow-sm">

                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "1rem"
                    }}>
                    <Text strong style={{ color: "rgb(67 149 143)" }}>
                        Total Form Count: {forms.length}
                    </Text>

                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => setIsModalVisible(true)} >
                        Add Form
                    </Button>
                </div>

                <Table
                    columns={columns}
                    dataSource={forms}
                    pagination={{ pageSize: 9 }}
                />
            </Card>


            {/* ---------- MODAL START ---------- */}
            <Modal
                title="Create New Form"
                open={isModalVisible}
                onCancel={() => setIsModalVisible(false)}
                footer={null}
                width={600}
            >
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={(values) => {
                        const action = form.__SUBMIT_ACTION__ || "save";
                        handleAddForm(values, action);
                    }}
                >

                    {/* HEADER ROW */}
                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "10px"
                    }}>
                        {/* <Text strong>
                            Creating Form #{forms.length + 1}
                        </Text> */}

                        {/* <Text strong style={{ color: "rgb(67 149 143)" }}>
                            Total Count: {forms.length}
                        </Text> */}
                    </div>

                    {/* FORM DATA LABEL + COUNT */}
                    <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}>
                        {/* <label style={{ fontWeight: 600, fontSize: "14px" }}>
                            Form Data
                        </label> */}

                        <Text strong style={{ color: "#43958F" }}>
                            Form No: {forms.length + 1}
                        </Text>
                    </div>

                    <Form.Item
                        name="formData"
                        style={{ marginTop: "5px" }}
                        rules={[{ required: true, message: 'Please enter form data' }]}
                    >
                        <Input.TextArea rows={8} placeholder="Enter form data" />
                    </Form.Item>

                    {/* BUTTONS */}
                    <Form.Item>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "flex-end",
                                gap: "10px",
                                marginTop: "20px"
                            }}
                        >
                            <Button
                                type="primary"
                                onClick={() => {
                                    form.__SUBMIT_ACTION__ = "save";
                                    form.submit();
                                }}
                            >
                                Save
                            </Button>

                            <Button
                                type="primary"
                                onClick={() => {
                                    form.__SUBMIT_ACTION__ = "continue";
                                    form.submit();
                                }}
                            >
                                Save & Next
                            </Button>
                        </div>
                    </Form.Item>
                </Form>
            </Modal>
            {/* ---------- MODAL END ---------- */}

        </div>
    );
}
