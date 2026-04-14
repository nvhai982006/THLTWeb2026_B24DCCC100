import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Input, Select, Space, message, Popconfirm, Tag, Form } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import CourseModal from './CourseModal';

const KEYS = {
    COURSES: 'ktgk_courses',
};

export interface Course {
    id: string;
    name: string;
    instructor: string;
    studentCount: number;
    description: string;
    status: 'Đang mở' | 'Đã kết thúc' | 'Tạm dừng';
}

export const INSTRUCTORS = [
    'Nguyễn Văn A',
    'Trần Thị B',
    'Lê Hoàng C',
    'Phạm Mai D'
];

export const STATUSES = ['Đang mở', 'Đã kết thúc', 'Tạm dừng'];

const initialCourses: Course[] = [
    {
        id: 'KH001',
        name: 'Lập trình Web Frontend',
        instructor: 'Nguyễn Văn A',
        studentCount: 30,
        description: '<p>Khóa học cơ bản HTML, CSS, JS, ReactJS</p>',
        status: 'Đang mở'
    },
    {
        id: 'KH002',
        name: 'Lập trình Nodejs Backend',
        instructor: 'Trần Thị B',
        studentCount: 0,
        description: '<p>Thiết kế và phát triển RESTful API hiệu quả</p>',
        status: 'Tạm dừng'
    }
];

function loadLS<T>(key: string, defaultVal: T): T {
    const data = localStorage.getItem(key);
    if (data) {
        try {
            return JSON.parse(data);
        } catch (e) {
            return defaultVal;
        }
    }
    return defaultVal;
}

function saveLS(key: string, data: any) {
    localStorage.setItem(key, JSON.stringify(data));
}

const QuanLyKhoaHoc: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [searchText, setSearchText] = useState('');
    const [filterInstructor, setFilterInstructor] = useState<string | null>(null);
    const [filterStatus, setFilterStatus] = useState<string | null>(null);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form] = Form.useForm();

    useEffect(() => {
        const savedCourses = loadLS<Course[]>(KEYS.COURSES, []);
        if (savedCourses.length === 0) {
            setCourses(initialCourses);
            saveLS(KEYS.COURSES, initialCourses);
        } else {
            setCourses(savedCourses);
        }
    }, []);

    const handleOpenModal = (record?: Course) => {
        if (record) {
            setEditingId(record.id);
            form.setFieldsValue(record);
        } else {
            setEditingId(null);
            form.resetFields();
            form.setFieldsValue({
                studentCount: 0,
                status: 'Đang mở'
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        form.resetFields();
    };

    const handleSaveCourse = (values: any) => {
        if (editingId) {
            const updatedCourses = courses.map(c =>
                c.id === editingId ? { ...c, ...values } : c
            );
            setCourses(updatedCourses);
            saveLS(KEYS.COURSES, updatedCourses);
            message.success('Cập nhật khóa học thành công!');
        } else {
            const isIdExist = courses.some(c => c.id === values.id);
            if (isIdExist) {
                message.error('ID khóa học đã tồn tại! Vui lòng dùng ID khác.');
                return;
            }
            const newCourse: Course = { ...values };
            const updatedCourses = [...courses, newCourse];
            setCourses(updatedCourses);
            saveLS(KEYS.COURSES, updatedCourses);
            message.success('Thêm khóa học thành công!');
        }
        handleCloseModal();
    };

    const handleDeleteCourse = (id: string) => {
        const course = courses.find(c => c.id === id);
        if (course && course.studentCount > 0) {
            message.warning('Chỉ cho phép xóa khóa học chưa có học viên!');
            return;
        }

        const filteredCourses = courses.filter(c => c.id !== id);
        setCourses(filteredCourses);
        saveLS(KEYS.COURSES, filteredCourses);
        message.success('Đã xóa khóa học thành công!');
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Đang mở': return 'green';
            case 'Đã kết thúc': return 'red';
            case 'Tạm dừng': return 'orange';
            default: return 'blue';
        }
    };

    const columns = [
        {
            title: 'ID KH',
            dataIndex: 'id',
            key: 'id',
            width: 100,
            align: 'center' as const,
        },
        {
            title: 'Tên khóa học',
            dataIndex: 'name',
            key: 'name',
        },
        {
            title: 'Giảng viên',
            dataIndex: 'instructor',
            key: 'instructor',
        },
        {
            title: 'Số học viên',
            dataIndex: 'studentCount',
            key: 'studentCount',
            sorter: (a: Course, b: Course) => a.studentCount - b.studentCount,
            align: 'center' as const,
        },
        {
            title: 'Trạng thái',
            dataIndex: 'status',
            key: 'status',
            align: 'center' as const,
            render: (status: string) => <Tag color={getStatusColor(status)}>{status}</Tag>
        },
        {
            title: 'Thao tác',
            key: 'action',
            align: 'center' as const,
            render: (_: any, record: Course) => (
                <Space size="middle">
                    <Button
                        type="primary"
                        icon={<EditOutlined />}
                        size="small"
                        onClick={() => handleOpenModal(record)}
                    >
                        Sửa
                    </Button>
                    <Popconfirm
                        title="Bạn có chắc chắn muốn xóa khóa học này?"
                        onConfirm={() => handleDeleteCourse(record.id)}
                        okText="Có"
                        cancelText="Không"
                        disabled={record.studentCount > 0}
                    >
                        <Button
                            danger
                            icon={<DeleteOutlined />}
                            size="small"
                            disabled={record.studentCount > 0}
                            title={record.studentCount > 0 ? "Chỉ được xóa khóa học có 0 học viên" : ""}
                        >
                            Xóa
                        </Button>
                    </Popconfirm>
                </Space>
            )
        }
    ];

    const displayData = courses.filter(c => {
        const matchName = c.name.toLowerCase().includes(searchText.toLowerCase());
        const matchInstructor = filterInstructor ? c.instructor === filterInstructor : true;
        const matchStatus = filterStatus ? c.status === filterStatus : true;
        return matchName && matchInstructor && matchStatus;
    });

    return (
        <Card title="Quản lý Khóa học trực tuyến" style={{ margin: 20 }}>
            <div style={{ marginBottom: 16, display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                    <Input
                        placeholder="Tìm kiếm tên khóa học..."
                        prefix={<SearchOutlined />}
                        value={searchText}
                        onChange={e => setSearchText(e.target.value)}
                        style={{ width: 250 }}
                        allowClear
                    />

                    <Select
                        placeholder="Lọc theo giảng viên"
                        style={{ width: 200 }}
                        allowClear
                        onChange={value => setFilterInstructor(value)}
                    >
                        {INSTRUCTORS.map(ins => (
                            <Select.Option key={ins} value={ins}>{ins}</Select.Option>
                        ))}
                    </Select>

                    <Select
                        placeholder="Lọc theo trạng thái"
                        style={{ width: 150 }}
                        allowClear
                        onChange={value => setFilterStatus(value)}
                    >
                        {STATUSES.map(st => (
                            <Select.Option key={st} value={st}>{st}</Select.Option>
                        ))}
                    </Select>
                </div>

                <Button type="primary" icon={<PlusOutlined />} onClick={() => handleOpenModal()}>
                    Thêm Khóa học
                </Button>
            </div>

            <Table
                columns={columns}
                dataSource={displayData}
                rowKey="id"
                pagination={{ pageSize: 5 }}
                bordered
            />

            <CourseModal
                open={isModalOpen}
                editingId={editingId}
                courses={courses}
                onCancel={handleCloseModal}
                onOk={handleSaveCourse}
                form={form}
            />
        </Card>
    );
};

export default QuanLyKhoaHoc;
