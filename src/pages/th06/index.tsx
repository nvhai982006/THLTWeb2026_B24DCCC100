import React, { useState, useEffect } from 'react';
import { Card, Tabs, Modal, Form, message } from 'antd';

import { KEYS, loadLS, saveLS, Destination, ItineraryItem, initialDestinations } from './shared';
import ModalContent from './ModalContent';
import TabKhamPha from './TabKhamPha';
import TabLichTrinh from './TabLichTrinh';
import TabNganSach from './TabNganSach';
import TabAdmin from './TabAdmin';

const QuanLyDuLich: React.FC = () => {

    const [destinations, setDestinations] = useState<Destination[]>([]);
    const [itineraries, setItineraries] = useState<ItineraryItem[]>([]);
    const [budgetLimit, setBudgetLimit] = useState<number>(10000000);

    const [activeTab, setActiveTab] = useState('1');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState(''); 
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form] = Form.useForm();

    useEffect(() => {
        // Init destinations with default values if empty
        const savedDest = loadLS<Destination>(KEYS.DESTINATIONS, []);
        if (savedDest.length === 0) {
            setDestinations(initialDestinations);
            saveLS(KEYS.DESTINATIONS, initialDestinations);
        } else {
            setDestinations(savedDest);
        }

        setItineraries(loadLS<ItineraryItem>(KEYS.ITINERARY, []));
        
        const savedBudget = localStorage.getItem(KEYS.BUDGET);
        if (savedBudget) {
            setBudgetLimit(Number(savedBudget));
        }
    }, []);

    const save = (key: string, data: any) => saveLS(key, data);

    const handleFinish = (values: any) => {
        if (modalType === 'destination') {
            const destData: Destination = {
                id: editingId || Date.now().toString(),
                name: values.name,
                location: values.location,
                description: values.description,
                type: values.type,
                price: values.price,
                rating: values.rating,
                timeToVisit: values.timeToVisit,
                costs: {
                    food: values.costFood || 0,
                    stay: values.costStay || 0,
                    travel: values.costTravel || 0
                }
            };

            if (editingId) {
                const newData = destinations.map(d => d.id === editingId ? destData : d);
                setDestinations(newData);
                save(KEYS.DESTINATIONS, newData);

                // Update itinerary as well
                const newItinerary = itineraries.map(i => i.id === editingId ? { ...i, ...destData } : i);
                setItineraries(newItinerary);
                save(KEYS.ITINERARY, newItinerary);

                message.success('Cập nhật điểm đến thành công!');
            } else {
                const newData = [...destinations, destData];
                setDestinations(newData);
                save(KEYS.DESTINATIONS, newData);
                message.success('Thêm điểm đến mới thành công!');
            }
        }

        setIsModalOpen(false);
        form.resetFields();
    };

    const handleDelete = (id: string, type: string) => {
        if (type === 'destination') {
            const hasItinerary = itineraries.some(i => i.id === id);
            if (hasItinerary) {
                message.warning('Không thể xóa địa điểm đang nằm trong lịch trình!');
                return;
            }
            if (window.confirm("Xác nhận xóa địa điểm này?")) {
                const d = destinations.filter(i => i.id !== id);
                setDestinations(d);
                save(KEYS.DESTINATIONS, d);
                message.info('Đã xóa thành công!');
            }
        }

        if (type === 'itinerary') {
            const d = itineraries.filter(i => i.itineraryId !== id);
            setItineraries(d);
            save(KEYS.ITINERARY, d);
            message.info('Đã xóa điểm đến khỏi lịch trình!');
        }
    };

    const openModal = (type: string, record?: Destination | null) => {
        setModalType(type);
        if (record) {
            setEditingId(record.id);
            form.setFieldsValue({
                ...record,
                costFood: record.costs.food,
                costStay: record.costs.stay,
                costTravel: record.costs.travel
            });
        } else {
            setEditingId(null);
            form.resetFields();
        }
        setIsModalOpen(true);
    };

    return (
        <Card title="Ứng Dụng Lên Kế Hoạch Du Lịch" style={{ margin: 20 }}>
            <Tabs activeKey={activeTab} onChange={setActiveTab} size="large">
                <Tabs.TabPane tab="1. Khám phá điểm đến" key="1">
                    <TabKhamPha 
                        destinations={destinations} 
                        itineraries={itineraries} 
                        setItineraries={setItineraries}
                        save={save}
                        KEYS={KEYS}
                    />
                </Tabs.TabPane>

                <Tabs.TabPane tab="2. Lịch trình du lịch" key="2">
                    <TabLichTrinh 
                        itineraries={itineraries} 
                        setItineraries={setItineraries}
                        handleDelete={handleDelete}
                        save={save}
                        KEYS={KEYS}
                    />
                </Tabs.TabPane>

                <Tabs.TabPane tab="3. Quản lý ngân sách" key="3">
                    <TabNganSach 
                        itineraries={itineraries}
                        budgetLimit={budgetLimit}
                        setBudgetLimit={setBudgetLimit}
                        save={save}
                        KEYS={KEYS}
                    />
                </Tabs.TabPane>

                <Tabs.TabPane tab="4. Quản trị hệ thống" key="4">
                    <TabAdmin 
                        destinations={destinations}
                        itineraries={itineraries}
                        openModal={openModal}
                        handleDelete={handleDelete}
                    />
                </Tabs.TabPane>
            </Tabs>

            <Modal 
                title={editingId ? 'Cập nhật điểm đến' : 'Thêm điểm đến mới'} 
                visible={isModalOpen} 
                onCancel={() => { setIsModalOpen(false); form.resetFields(); }} 
                onOk={() => form.submit()} 
                destroyOnClose 
                width={800}
            >
                <Form form={form} layout="vertical" onFinish={handleFinish}>
                    <ModalContent modalType={modalType} />
                </Form>
            </Modal>
        </Card>
    );
};

export default QuanLyDuLich;
