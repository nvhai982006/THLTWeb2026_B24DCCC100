import React, { useState, useEffect } from 'react';
import { Card, Tabs, Modal, Form, message, Typography } from 'antd';
import dayjs, { Dayjs } from 'dayjs';
import isBetween from 'dayjs/plugin/isBetween';

import { Service, Staff, Appointment, Review, KEYS, loadLS, saveLS } from './shared';
import ModalContent from './ModalContent';
import TabDichVuNhanVien from './TabDichVuNhanVien';
import TabLichHen, { LichHenTabLabel } from './TabLichHen';
import TabDanhGia from './TabDanhGia';
import TabThongKe from './TabThongKe';

dayjs.extend(isBetween);

const { Title } = Typography;

const Baitap3: React.FC = () => {
    const [services, setServices] = useState<Service[]>([]);
    const [staffs, setStaffs] = useState<Staff[]>([]);
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [reviews, setReviews] = useState<Review[]>([]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState('');
    const [editItem, setEditItem] = useState<any>(null);
    const [selectedItem, setSelectedItem] = useState<any>(null);
    const [form] = Form.useForm();

    useEffect(() => {
        setServices(loadLS<Service>(KEYS.services));
        setStaffs(loadLS<Staff>(KEYS.staffs));
        setAppointments(loadLS<Appointment>(KEYS.appointments));
        setReviews(loadLS<Review>(KEYS.reviews));
    }, []);

    const openModal = (type: string, item: any = null, editData: any = null) => {
        setModalType(type);
        setSelectedItem(item);
        setEditItem(editData);
        setIsModalOpen(true);
        setTimeout(() => {
            if (editData) {
                if (type === 'appointment' && editData.date) {
                    form.setFieldsValue({ ...editData, date: dayjs(editData.date) });
                } else {
                    form.setFieldsValue(editData);
                }
            }
        }, 50);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditItem(null);
        form.resetFields();
    };

    const handleFinish = (values: any) => {
        if (modalType === 'service') {
            if (editItem) {
                const updated = services.map(s => s.id === editItem.id ? { ...s, ...values } : s);
                setServices(updated); saveLS(KEYS.services, updated);
                message.success('Cập nhật dịch vụ thành công!');
            } else {
                const newList = [...services, { id: Date.now().toString(), ...values }];
                setServices(newList); saveLS(KEYS.services, newList);
                message.success('Thêm dịch vụ thành công!');
            }
        }

        else if (modalType === 'staff') {
            if (editItem) {
                const updated = staffs.map(s => s.id === editItem.id ? { ...s, ...values } : s);
                setStaffs(updated); saveLS(KEYS.staffs, updated);
                message.success('Cập nhật nhân viên thành công!');
            } else {
                const newList = [...staffs, { id: Date.now().toString(), ...values }];
                setStaffs(newList); saveLS(KEYS.staffs, newList);
                message.success('Thêm nhân viên thành công!');
            }
        }

        else if (modalType === 'appointment') {
            const dateStr: string = (values.date as Dayjs).format('YYYY-MM-DD');
            const timeStr: string = values.time;
            const staff = staffs.find(s => s.id === values.staffId);
            const currentId = editItem?.id;

            const appsOnDate = appointments.filter(a =>
                a.staffId === values.staffId &&
                a.date === dateStr &&
                a.status !== 'Hủy' &&
                a.id !== currentId
            );

            if (staff && appsOnDate.length >= staff.maxPerDay) {
                message.error(`Nhân viên này chỉ nhận tối đa ${staff.maxPerDay} khách/ngày!`);
                return;
            }
            if (appsOnDate.some(a => a.time === timeStr)) {
                message.error('Nhân viên này đã có lịch hẹn vào khung giờ này!');
                return;
            }

            if (editItem) {
                const updated = appointments.map(a =>
                    a.id === currentId ? { ...a, ...values, date: dateStr, status: a.status } : a
                );
                setAppointments(updated); saveLS(KEYS.appointments, updated);
                message.success('Cập nhật lịch hẹn thành công!');
            } else {
                const newList: Appointment[] = [...appointments, {
                    id: Date.now().toString(), ...values, date: dateStr, status: 'Chờ duyệt'
                }];
                setAppointments(newList); saveLS(KEYS.appointments, newList);
                message.success('Đặt lịch thành công!');
            }
        }

        else if (modalType === 'review') {
            const app = selectedItem as Appointment;
            const newList: Review[] = [...reviews, {
                id: Date.now().toString(),
                appointmentId: app.id,
                staffId: app.staffId,
                serviceId: app.serviceId,
                ...values,
                reply: '',
            }];
            setReviews(newList); saveLS(KEYS.reviews, newList);
            message.success('Cảm ơn bạn đã đánh giá!');
        }

        else if (modalType === 'reply') {
            const updated = reviews.map(r =>
                r.id === selectedItem.id ? { ...r, reply: values.reply } : r
            );
            setReviews(updated); saveLS(KEYS.reviews, updated);
            message.success('Đã gửi phản hồi!');
        }

        closeModal();
    };

    const handleDelete = (id: string, type: 'service' | 'staff') => {
        if (type === 'service') {
            const d = services.filter(s => s.id !== id);
            setServices(d); saveLS(KEYS.services, d);
        } else {
            const d = staffs.filter(s => s.id !== id);
            setStaffs(d); saveLS(KEYS.staffs, d);
        }
        message.info('Đã xóa thành công!');
    };

    const changeStatus = (id: string, newStatus: Appointment['status']) => {
        const updated = appointments.map(a => a.id === id ? { ...a, status: newStatus } : a);
        setAppointments(updated); saveLS(KEYS.appointments, updated);
        message.success(`Cập nhật: ${newStatus}`);
    };

    const avgRating = (staffId: string): number => {
        const staffReviews = reviews.filter(r => r.staffId === staffId);
        if (!staffReviews.length) return 0;
        return staffReviews.reduce((s, r) => s + r.rating, 0) / staffReviews.length;
    };

    const modalTitle = {
        service: editItem ? 'Sửa Dịch vụ' : 'Thêm Dịch vụ',
        staff: editItem ? 'Sửa Nhân viên' : 'Thêm Nhân viên',
        appointment: editItem ? 'Sửa Lịch hẹn' : 'Tạo Lịch hẹn',
        review: 'Đánh giá dịch vụ',
        reply: 'Phản hồi đánh giá',
    }[modalType] ?? '';

    return (
        <Card
            title={<Title level={4} style={{ margin: 0 }}>Quản Lý Lịch</Title>}
            style={{ margin: 20 }}
        >
            <Tabs defaultActiveKey="1">
                <Tabs.TabPane tab="Dịch vụ & Nhân viên" key="1">
                    <TabDichVuNhanVien
                        services={services}
                        staffs={staffs}
                        avgRating={avgRating}
                        openModal={openModal}
                        handleDelete={handleDelete}
                    />
                </Tabs.TabPane>

                <Tabs.TabPane tab={<LichHenTabLabel appointments={appointments} />} key="2">
                    <TabLichHen
                        appointments={appointments}
                        services={services}
                        staffs={staffs}
                        reviews={reviews}
                        openModal={openModal}
                        changeStatus={changeStatus}
                    />
                </Tabs.TabPane>

                <Tabs.TabPane tab="Đánh giá & Phản hồi" key="3">
                    <TabDanhGia
                        reviews={reviews}
                        appointments={appointments}
                        staffs={staffs}
                        services={services}
                        openModal={openModal}
                    />
                </Tabs.TabPane>

                <Tabs.TabPane tab="Thống kê & Báo cáo" key="4">
                    <TabThongKe
                        appointments={appointments}
                        services={services}
                        staffs={staffs}
                        reviews={reviews}
                    />
                </Tabs.TabPane>
            </Tabs>

            <Modal
                title={modalTitle}
                visible={isModalOpen}
                onCancel={closeModal}
                onOk={() => form.submit()}
                okText={editItem ? 'Cập nhật' : 'Xác nhận'}
                cancelText="Hủy"
                destroyOnClose
            >
                <Form form={form} layout="vertical" onFinish={handleFinish}>
                    <ModalContent modalType={modalType} services={services} staffs={staffs} />
                </Form>
            </Modal>
        </Card>
    );
};

export default Baitap3;