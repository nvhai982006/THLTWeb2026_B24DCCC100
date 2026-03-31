import React, { useState } from 'react';
import { Table, Button, Space, Tag, Card, Modal, Input, message } from 'antd';
import { Application, Club, HistoryAction, formatDateDDMMYYYYHHMM } from './shared';

interface Props {
    applications: Application[];
    clubs: Club[];
    histories: HistoryAction[];
    openModal: (type: 'application', record?: Application) => void;
    handleDelete: (id: string, type: 'application') => void;
    handleApproveBatch: (ids: string[]) => void;
    handleRejectBatch: (ids: string[], reason: string) => void;
}

const TabQuanLyDonDangKy: React.FC<Props> = ({ 
    applications, clubs, histories, openModal, handleDelete, handleApproveBatch, handleRejectBatch 
}) => {
    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
    const [isRejectModalVisible, setIsRejectModalVisible] = useState(false);
    const [rejectReason, setRejectReason] = useState('');
    const [historyModalVisible, setHistoryModalVisible] = useState(false);
    const [currentAppId, setCurrentAppId] = useState<string | null>(null);

    const columns: any = [
        { title: 'Họ tên', dataIndex: 'fullName', key: 'fullName', sorter: (a: Application, b: Application) => a.fullName.localeCompare(b.fullName) },
        { title: 'SĐT', dataIndex: 'phone', key: 'phone' },
        { title: 'Giới tính', dataIndex: 'gender', key: 'gender' },
        { 
            title: 'CLB', 
            dataIndex: 'clubId', 
            key: 'clubId',
            render: (val: string) => clubs.find(c => c.id === val)?.name || 'N/A'
        },
        { 
            title: 'Trạng thái', 
            dataIndex: 'status', 
            key: 'status',
            render: (val: string) => {
                let color = 'orange';
                if (val === 'Approved') color = 'green';
                if (val === 'Rejected') color = 'red';
                return <Tag color={color}>{val}</Tag>;
            },
            filters: [
                { text: 'Pending', value: 'Pending' },
                { text: 'Approved', value: 'Approved' },
                { text: 'Rejected', value: 'Rejected' },
            ],
            onFilter: (value: any, record: Application) => record.status === value,
        },
        { 
            title: 'Ghi chú', 
            dataIndex: 'rejectionReason', 
            key: 'rejectionReason' 
        },
        {
            title: 'Thao tác',
            key: 'actions',
            render: (_: any, record: Application) => (
                <Space>
                    <Button type="link" onClick={() => openModal('application', record)}>Sửa</Button>
                    <Button type="link" onClick={() => { setCurrentAppId(record.id); setHistoryModalVisible(true); }}>Lịch sử</Button>
                    <Button type="link" danger onClick={() => handleDelete(record.id, 'application')}>Xóa</Button>
                </Space>
            )
        }
    ];

    const rowSelection = {
        selectedRowKeys,
        onChange: (newSelectedRowKeys: React.Key[]) => setSelectedRowKeys(newSelectedRowKeys),
    };

    const handleConfirmReject = () => {
        if (!rejectReason.trim()) {
            return message.error('Vui lòng nhập lý do từ chối!');
        }
        handleRejectBatch(selectedRowKeys as string[], rejectReason);
        setIsRejectModalVisible(false);
        setRejectReason('');
        setSelectedRowKeys([]);
    };

    const pendingForSelection = applications.filter(a => selectedRowKeys.includes(a.id) && a.status === 'Pending');

    return (
        <Card title="Quản lý Đơn đăng ký" extra={<Button type="primary" onClick={() => openModal('application')}>+ Tạo Đơn</Button>}>
            <div style={{ marginBottom: 16 }}>
                <Space>
                    <Button 
                        type="primary" 
                        disabled={pendingForSelection.length === 0} 
                        onClick={() => {
                            handleApproveBatch(pendingForSelection.map(a => a.id));
                            setSelectedRowKeys([]);
                        }}
                    >
                        Duyệt {pendingForSelection.length} đơn đã chọn
                    </Button>
                    <Button 
                        danger 
                        disabled={pendingForSelection.length === 0}
                        onClick={() => setIsRejectModalVisible(true)}
                    >
                        Từ chối {pendingForSelection.length} đơn đã chọn
                    </Button>
                </Space>
            </div>

            <Table 
                rowSelection={rowSelection}
                columns={columns} 
                dataSource={applications} 
                rowKey="id" 
                pagination={{ pageSize: 5 }} 
            />

            <Modal
                title="Xác nhận từ chối"
                visible={isRejectModalVisible}
                onOk={handleConfirmReject}
                onCancel={() => setIsRejectModalVisible(false)}
            >
                <p>Nhập lý do từ chối (Bắt buộc):</p>
                <Input.TextArea 
                    rows={4} 
                    value={rejectReason} 
                    onChange={e => setRejectReason(e.target.value)} 
                    placeholder="Lý do từ chối..."
                />
            </Modal>

            <Modal
                title="Lịch sử thao tác"
                visible={historyModalVisible}
                onCancel={() => setHistoryModalVisible(false)}
                footer={null}
            >
                <Table 
                    dataSource={histories.filter(h => h.applicationId === currentAppId).sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())}
                    rowKey="id"
                    pagination={false}
                    columns={[
                        { title: 'Thời gian', dataIndex: 'timestamp', render: (val) => formatDateDDMMYYYYHHMM(new Date(val)) },
                        { title: 'Thao tác', dataIndex: 'actionDetail' }
                    ]}
                />
            </Modal>
        </Card>
    );
};

export default TabQuanLyDonDangKy;
