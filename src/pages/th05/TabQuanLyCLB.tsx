import React from 'react';
import { Table, Button, Space, Avatar, Tag, Card } from 'antd';
import { Club } from './shared';

interface Props {
    clubs: Club[];
    openModal: (type: 'club', record?: Club) => void;
    handleDelete: (id: string, type: 'club') => void;
}

const TabQuanLyCLB: React.FC<Props> = ({ clubs, openModal, handleDelete }) => {
    const columns = [
        {
            title: 'Ảnh',
            dataIndex: 'avatar',
            key: 'avatar',
            render: (text: string) => <Avatar src={text} />
        },
        {
            title: 'Tên CLB',
            dataIndex: 'name',
            key: 'name',
            sorter: (a: Club, b: Club) => a.name.localeCompare(b.name)
        },
        {
            title: 'Thành lập',
            dataIndex: 'establishedDate',
            key: 'establishedDate',
            sorter: (a: Club, b: Club) => a.establishedDate.localeCompare(b.establishedDate)
        },
        {
            title: 'Chủ nhiệm',
            dataIndex: 'president',
            key: 'president',
        },
        {
            title: 'Hoạt động',
            dataIndex: 'isActive',
            key: 'isActive',
            render: (val: boolean) => <Tag color={val ? 'green' : 'red'}>{val ? 'Có' : 'Không'}</Tag>,
            filters: [
                { text: 'Có', value: true },
                { text: 'Không', value: false },
            ],
            onFilter: (value: any, record: Club) => record.isActive === value,
        },
        {
            title: 'Thao tác',
            key: 'actions',
            render: (_: any, record: Club) => (
                <Space>
                    <Button type="link" onClick={() => openModal('club', record)}>Sửa</Button>
                    <Button type="link" danger onClick={() => handleDelete(record.id, 'club')}>Xóa</Button>
                </Space>
            )
        }
    ];

    return (
        <Card 
            title="Danh sách Câu lạc bộ" 
            extra={<Button type="primary" onClick={() => openModal('club')}>+ Thêm mới CLB</Button>}
        >
            <Table 
                columns={columns} 
                dataSource={clubs} 
                rowKey="id" 
                pagination={{ pageSize: 5 }} 
            />
        </Card>
    );
};

export default TabQuanLyCLB;
