import React, { useState, useEffect } from 'react';
import { Card, Tabs, Modal, Form, message } from 'antd';
import moment from 'moment';
import { KEYS, loadLS, saveLS, Club, Application, HistoryAction, formatDateDDMMYYYYHHMM } from './shared';
import TabQuanLyCLB from './TabQuanLyCLB';
import TabQuanLyDonDangKy from './TabQuanLyDonDangKy';
import TabThanhVienCLB from './TabThanhVienCLB';
import TabBaoCao from './TabBaoCao';
import ModalForms from './ModalForms';

const QuanLyCauLacBo: React.FC = () => {
    const [clubs, setClubs] = useState<Club[]>([]);
    const [applications, setApplications] = useState<Application[]>([]);
    const [histories, setHistories] = useState<HistoryAction[]>([]);
    
    const [activeTab, setActiveTab] = useState('1');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState<'club' | 'application'>('club');
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form] = Form.useForm();

    useEffect(() => {
        setClubs(loadLS<Club>(KEYS.clubs));
        setApplications(loadLS<Application>(KEYS.applications));
        setHistories(loadLS<HistoryAction>(KEYS.history));
    }, []);

    const save = (key: string, data: any) => saveLS(key, data);

    const handleFinish = (values: any) => {
        if (modalType === 'club') {
            const newClub: Club = {
                id: editingId || Date.now().toString(),
                avatar: values.avatar,
                name: values.name,
                establishedDate: values.establishedDate.format('DD/MM/YYYY'),
                president: values.president,
                isActive: values.isActive,
                description: values.description
            };

            let newData;
            if (editingId) {
                newData = clubs.map(c => c.id === editingId ? newClub : c);
                message.success('Cập nhật CLB thành công!');
            } else {
                newData = [...clubs, newClub];
                message.success('Thêm CLB thành công!');
            }
            setClubs(newData);
            save(KEYS.clubs, newData);
        } else if (modalType === 'application') {
            const newApp: Application = {
                id: editingId || Date.now().toString(),
                fullName: values.fullName,
                email: values.email,
                phone: values.phone,
                gender: values.gender,
                address: values.address,
                skills: values.skills,
                clubId: values.clubId,
                reasonToJoin: values.reasonToJoin,
                status: editingId ? (applications.find(a => a.id === editingId)?.status || 'Pending') : 'Pending',
                rejectionReason: editingId ? applications.find(a => a.id === editingId)?.rejectionReason : undefined
            };

            let newData;
            if (editingId) {
                newData = applications.map(a => a.id === editingId ? newApp : a);
                message.success('Cập nhật đơn đăng ký thành công!');
            } else {
                newData = [...applications, newApp];
                message.success('Tạo đơn đăng ký thành công!');
            }
            setApplications(newData);
            save(KEYS.applications, newData);
        }

        setIsModalOpen(false);
        form.resetFields();
        setEditingId(null);
    };

    const handleDelete = (id: string, type: 'club' | 'application') => {
        if (type === 'club') {
            const hasApp = applications.some(a => a.clubId === id);
            if (hasApp) {
                message.warning('Không thể xóa CLB đã có đơn đăng ký!');
                return;
            }
            if (window.confirm("Xác nhận xóa CLB?")) {
                const newData = clubs.filter(c => c.id !== id);
                setClubs(newData);
                save(KEYS.clubs, newData);
                message.info('Đã xóa CLB');
            }
        } else {
            if (window.confirm("Xác nhận xóa Đơn đăng ký?")) {
                const newData = applications.filter(a => a.id !== id);
                setApplications(newData);
                save(KEYS.applications, newData);
                message.info('Đã xóa Đơn đăng ký');
            }
        }
    };

    const openModal = (type: 'club' | 'application', record?: any) => {
        setModalType(type);
        setEditingId(record?.id || null);
        if (record) {
            const fields = { ...record };
            if (type === 'club') fields.establishedDate = moment(record.establishedDate, 'DD/MM/YYYY');
            form.setFieldsValue(fields);
        } else {
            form.resetFields();
            if (type === 'club') form.setFieldsValue({ isActive: true });
        }
        setIsModalOpen(true);
    };

    const handleApproveBatch = (ids: string[]) => {
        const nowStr = formatDateDDMMYYYYHHMM(new Date());
        let newHistories = [...histories];
        const newData = applications.map(a => {
            if (ids.includes(a.id)) {
                const actionDetail = `Admin đã Approved vào lúc ${nowStr}`;
                const newHist: HistoryAction = {
                    id: Date.now().toString() + Math.random().toString(),
                    applicationId: a.id,
                    timestamp: new Date().toISOString(),
                    actionDetail
                };
                newHistories.push(newHist);
                return { ...a, status: 'Approved' as const, rejectionReason: undefined };
            }
            return a;
        });
        setApplications(newData);
        save(KEYS.applications, newData);
        setHistories(newHistories);
        save(KEYS.history, newHistories);
        message.success(`Đã duyệt ${ids.length} đơn!`);
    };

    const handleRejectBatch = (ids: string[], reason: string) => {
        const nowStr = formatDateDDMMYYYYHHMM(new Date());
        let newHistories = [...histories];
        const newData = applications.map(a => {
            if (ids.includes(a.id)) {
                const actionDetail = `Admin đã Rejected vào lúc ${nowStr} với lý do: ${reason}`;
                const newHist: HistoryAction = {
                    id: Date.now().toString() + Math.random().toString(),
                    applicationId: a.id,
                    timestamp: new Date().toISOString(),
                    actionDetail
                };
                newHistories.push(newHist);
                return { ...a, status: 'Rejected' as const, rejectionReason: reason };
            }
            return a;
        });
        setApplications(newData);
        save(KEYS.applications, newData);
        setHistories(newHistories);
        save(KEYS.history, newHistories);
        message.success(`Đã từ chối ${ids.length} đơn!`);
    };

    const handleMoveMembers = (ids: string[], newClubId: string) => {
        const clubName = clubs.find(c => c.id === newClubId)?.name;
        let newHistories = [...histories];
        const nowStr = formatDateDDMMYYYYHHMM(new Date());
        
        const newData = applications.map(a => {
            if (ids.includes(a.id)) {
                const actionDetail = `Admin đã đổi bộ vào CLB ${clubName} lúc ${nowStr}`;
                const newHist: HistoryAction = {
                    id: Date.now().toString() + Math.random().toString(),
                    applicationId: a.id,
                    timestamp: new Date().toISOString(),
                    actionDetail
                };
                newHistories.push(newHist);
                return { ...a, clubId: newClubId };
            }
            return a;
        });
        
        setApplications(newData);
        save(KEYS.applications, newData);
        setHistories(newHistories);
        save(KEYS.history, newHistories);
        message.success(`Đã chuyển ${ids.length} thành viên sang CLB ${clubName}`);
    };

    return (
        <Card title="Hệ Thống Quản Lý Câu Lạc Bộ" style={{ margin: 20 }}>
            <Tabs activeKey={activeTab} onChange={setActiveTab}>
                <Tabs.TabPane tab="1. Quản lý Câu lạc bộ" key="1">
                    <TabQuanLyCLB clubs={clubs} openModal={openModal} handleDelete={handleDelete} />
                </Tabs.TabPane>
                <Tabs.TabPane tab="2. Quản lý Đơn đăng ký" key="2">
                    <TabQuanLyDonDangKy 
                        applications={applications} 
                        clubs={clubs} 
                        histories={histories}
                        openModal={openModal} 
                        handleDelete={handleDelete}
                        handleApproveBatch={handleApproveBatch}
                        handleRejectBatch={handleRejectBatch}
                    />
                </Tabs.TabPane>
                <Tabs.TabPane tab="3. Thành viên CLB" key="3">
                    <TabThanhVienCLB 
                        members={applications.filter(a => a.status === 'Approved')} 
                        clubs={clubs} 
                        handleMoveMembers={handleMoveMembers} 
                    />
                </Tabs.TabPane>
                <Tabs.TabPane tab="4. Báo cáo & Thống kê" key="4">
                    <TabBaoCao clubs={clubs} applications={applications} />
                </Tabs.TabPane>
            </Tabs>

            <Modal
                title={editingId ? `Cập nhật ${modalType === 'club' ? 'Câu lạc bộ' : 'Đơn đăng ký'}` : `Thêm mới ${modalType === 'club' ? 'Câu lạc bộ' : 'Đơn đăng ký'}`}
                visible={isModalOpen}
                onCancel={() => { setIsModalOpen(false); setEditingId(null); form.resetFields(); }}
                onOk={() => form.submit()}
                destroyOnClose
                width={800}
            >
                <Form form={form} layout="vertical" onFinish={handleFinish}>
                    <ModalForms modalType={modalType} clubs={clubs} />
                </Form>
            </Modal>
        </Card>
    );
};

export default QuanLyCauLacBo;
