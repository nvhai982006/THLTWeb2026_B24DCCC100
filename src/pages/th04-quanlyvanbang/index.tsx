import React, { useState, useEffect } from 'react';
import { Card, Tabs, Modal, Form, message } from 'antd';
import dayjs from 'dayjs';
import { KEYS, loadLS, saveLS, Book, Decision, Config, Diploma } from './shared';
import ModalContent from './ModalContent';
import TabSoQuyetDinh from './TabSoQuyetDinh';
import TabCauHinh from './TabCauHinh';
import TabVanBang from './TabVanBang';
import TabTraCuu from './TabTraCuu';

const QuanLyVanBang: React.FC = () => {
    // === 1. STATES DỮ LIỆU ===
    const [books, setBooks] = useState<Book[]>([]);
    const [decisions, setDecisions] = useState<Decision[]>([]);
    const [configs, setConfigs] = useState<Config[]>([]);
    const [diplomas, setDiplomas] = useState<Diploma[]>([]);
    
    // States cho UI
    const [activeTab, setActiveTab] = useState('1');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState(''); 
    const [form] = Form.useForm();

    // === 2. LOAD DATA ===
    useEffect(() => {
        setBooks(loadLS<Book>(KEYS.books));
        setDecisions(loadLS<Decision>(KEYS.decisions));
        setConfigs(loadLS<Config>(KEYS.configs));
        setDiplomas(loadLS<Diploma>(KEYS.diplomas));
    }, []);

    const save = (key: string, data: any) => saveLS(key, data);

    // === 3. XỬ LÝ SUBMIT FORM ===
    const handleFinish = (values: any) => {
        const id = Date.now().toString();

        if (modalType === 'book') {
            if (values.year > new Date().getFullYear()) {
                return message.error('Năm không hợp lệ! Không được vượt quá năm hiện tại.');
            }
            if (books.some(b => b.year === values.year)) {
                return message.error('Năm này đã có sổ văn bằng!');
            }
            const newData = [...books, { id, year: values.year, currentEntry: 0 }];
            setBooks(newData); save(KEYS.books, newData);
            message.success('Mở sổ mới thành công!');

        } else if (modalType === 'decision') {
            const newData = [...decisions, { 
                id, ...values, 
                date: values.date.format('YYYY-MM-DD'),
                lookupCount: 0 
            }];
            setDecisions(newData); save(KEYS.decisions, newData);
            message.success('Thêm Quyết định thành công!');

        } else if (modalType === 'config') {
            const newData = [...configs, { id, ...values }];
            setConfigs(newData); save(KEYS.configs, newData);
            message.success('Cấu hình trường dữ liệu thành công!');

        } else if (modalType === 'diploma') {
            const decision = decisions.find(d => d.id === values.decisionId);
            if (!decision) return message.error('Vui lòng chọn Quyết định!');

            const bookIndex = books.findIndex(b => b.id === decision.bookId);
            if (bookIndex === -1) return message.error('Không tìm thấy sổ văn bằng!');

            const newEntryNumber = (books[bookIndex].currentEntry || 0) + 1;
            
            // Cập nhật sổ (Immutable)
            const updatedBooks = books.map((b, idx) => idx === bookIndex ? { ...b, currentEntry: newEntryNumber } : b);
            setBooks(updatedBooks); save(KEYS.books, updatedBooks);

            // Xử lý dữ liệu động
            const dynamicData: any = {};
            configs.forEach(c => {
                let val = values[`dynamic_${c.id}`];
                if (c.dataType === 'Date' && val) val = val.format('YYYY-MM-DD');
                dynamicData[c.id] = val;
            });

            const newDiploma: Diploma = {
                id,
                decisionId: values.decisionId,
                entryNumber: newEntryNumber,
                diplomaNumber: values.diplomaNumber,
                studentId: values.studentId,
                fullName: values.fullName,
                dob: values.dob.format('YYYY-MM-DD'),
                dynamicData
            };

            const newData = [...diplomas, newDiploma];
            setDiplomas(newData); save(KEYS.diplomas, newData);
            message.success(`Thêm văn bằng thành công! Số vào sổ: ${newEntryNumber}`);
        }

        setIsModalOpen(false);
        form.resetFields();
    };

    // === 4. XÓA DỮ LIỆU ===
    const handleDelete = (id: string, type: string) => {
        // Data Integrity Check
        if (type === 'book') {
            const hasDecision = decisions.some(d => d.bookId === id);
            if (hasDecision) return message.warning('Không thể xóa Sổ đã có Quyết định! Vui lòng xóa các Quyết định liên quan trước.');
        }
        if (type === 'decision') {
            const hasDiploma = diplomas.some(dip => dip.decisionId === id);
            if (hasDiploma) return message.warning('Không thể xóa Quyết định đã cấp Văn bằng! Vui lòng xóa các Văn bằng liên quan trước.');
        }

        if (window.confirm("Xác nhận xóa?")) {
            if (type === 'book') { const d = books.filter(i => i.id !== id); setBooks(d); save(KEYS.books, d); }
            if (type === 'decision') { const d = decisions.filter(i => i.id !== id); setDecisions(d); save(KEYS.decisions, d); }
            if (type === 'config') { const d = configs.filter(i => i.id !== id); setConfigs(d); save(KEYS.configs, d); }
            if (type === 'diploma') { const d = diplomas.filter(i => i.id !== id); setDiplomas(d); save(KEYS.diplomas, d); }
            message.info('Đã xóa thành công!');
        }
    };

    const openModal = (type: string) => {
        setModalType(type);
        setIsModalOpen(true);
    };

    return (
        <Card title="Hệ Thống Quản Lý & Tra Cứu Văn Bằng" style={{ margin: 20 }}>
            <Tabs activeKey={activeTab} onChange={setActiveTab}>
                <Tabs.TabPane tab="1. Quản lý Sổ & Quyết định" key="1">
                    <TabSoQuyetDinh books={books} decisions={decisions} openModal={openModal} handleDelete={handleDelete} />
                </Tabs.TabPane>

                <Tabs.TabPane tab="2. Cấu hình Phụ lục VB" key="2">
                    <TabCauHinh configs={configs} openModal={openModal} handleDelete={handleDelete} />
                </Tabs.TabPane>

                <Tabs.TabPane tab="3. Thông tin Văn bằng" key="3">
                    <TabVanBang diplomas={diplomas} configs={configs} decisions={decisions} openModal={openModal} handleDelete={handleDelete} />
                </Tabs.TabPane>

                <Tabs.TabPane tab="4. Tra Cứu" key="4">
                    <TabTraCuu diplomas={diplomas} decisions={decisions} setDecisions={setDecisions} save={save} />
                </Tabs.TabPane>
            </Tabs>

            <Modal 
                title={modalType === 'diploma' ? 'Cấp Văn Bằng Mới' : 'Cập nhật hệ thống'} 
                visible={isModalOpen} 
                onCancel={() => { setIsModalOpen(false); form.resetFields(); }} 
                onOk={() => form.submit()} 
                destroyOnClose 
                width={600}
            >
                <Form form={form} layout="vertical" onFinish={handleFinish}>
                    <ModalContent modalType={modalType} books={books} decisions={decisions} configs={configs} />
                </Form>
            </Modal>
        </Card>
    );
};

export default QuanLyVanBang;