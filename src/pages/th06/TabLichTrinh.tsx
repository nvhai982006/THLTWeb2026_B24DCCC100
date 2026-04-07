import React, { useMemo } from 'react';
import { Row, Col, Typography, Button, Popconfirm } from 'antd';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import { DeleteOutlined, ClockCircleOutlined, DollarCircleOutlined } from '@ant-design/icons';
import { ItineraryItem } from './shared';

const { Title, Text } = Typography;

interface TabLichTrinhProps {
    itineraries: ItineraryItem[];
    setItineraries: (val: ItineraryItem[]) => void;
    handleDelete: (id: string, type: string) => void;
    save: (key: string, data: any) => void;
    KEYS: any;
}

const TabLichTrinh: React.FC<TabLichTrinhProps> = ({ itineraries, setItineraries, handleDelete, save, KEYS }) => {

    const days = [1, 2, 3];

    const getItemsByDay = (day: number) => {
        return itineraries.filter(item => item.day === day);
    };

    const handleRemove = (id: string) => {
        handleDelete(id, 'itinerary');
    };

    const onDragEnd = (result: DropResult) => {
        const { source, destination, draggableId } = result;
        if (!destination) return;
        if (source.droppableId === destination.droppableId && source.index === destination.index) return;

        const newItinerary = Array.from(itineraries);
        const destDay = parseInt(destination.droppableId.split('-')[1]);

        const itemIndex = newItinerary.findIndex(i => i.itineraryId === draggableId);
        if (itemIndex > -1) {
            newItinerary[itemIndex].day = destDay;
            setItineraries([...newItinerary]);
            save(KEYS.ITINERARY, newItinerary);
        }
    };

    const totalBudget = useMemo(() => {
        return itineraries.reduce((sum, item) => sum + item.price, 0);
    }, [itineraries]);

    const totalTime = useMemo(() => {
        return itineraries.reduce((sum, item) => sum + item.timeToVisit, 0);
    }, [itineraries]);

    const formatVND = (price: number) => {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
    };

    return (
        <div>
            <div style={{ marginBottom: 24, padding: 16, background: '#e6f7ff', borderRadius: 8, border: '1px solid #91d5ff' }}>
                <Row>
                    <Col span={12}>
                        <Title level={4} style={{ margin: 0, color: '#0050b3' }}>Tổng kết hành trình</Title>
                        <Text>Tổng số điểm đến: <strong>{itineraries.length}</strong></Text>
                    </Col>
                    <Col span={12} style={{ textAlign: 'right' }}>
                        <div><strong style={{ fontSize: 18 }}><DollarCircleOutlined /> Chi phí tham khảo: {formatVND(totalBudget)}</strong></div>
                        <div><Text type="secondary"><ClockCircleOutlined /> Tổng thời gian: {totalTime} giờ</Text></div>
                    </Col>
                </Row>
            </div>

            <DragDropContext onDragEnd={onDragEnd}>
                <Row gutter={16}>
                    {days.map(day => {
                        const dayItems = getItemsByDay(day);
                        return (
                            <Col xs={24} md={8} key={`day-${day}`}>
                                <div className="day-column">
                                    <Title level={5} style={{ borderBottom: '2px solid #1890ff', paddingBottom: 8 }}>Ngày {day}</Title>
                                    <Droppable droppableId={`day-${day}`}>
                                        {(provided, snapshot) => (
                                            <div
                                                ref={provided.innerRef}
                                                {...provided.droppableProps}
                                                style={{
                                                    background: snapshot.isDraggingOver ? '#f5f5f5' : 'transparent',
                                                    minHeight: 200,
                                                    padding: '8px 0',
                                                    borderRadius: 4
                                                }}
                                            >
                                                {dayItems.length === 0 && (
                                                    <div style={{ color: '#ccc', textAlign: 'center', paddingTop: 40 }}>
                                                        Kéo thả địa điểm vào đây
                                                    </div>
                                                )}
                                                {dayItems.map((item, index) => (
                                                    <Draggable key={item.itineraryId} draggableId={item.itineraryId} index={index}>
                                                        {(provided, snapshot) => (
                                                            <div
                                                                ref={provided.innerRef}
                                                                {...provided.draggableProps}
                                                                {...provided.dragHandleProps}
                                                                className="itinerary-item"
                                                                style={{
                                                                    ...provided.draggableProps.style,
                                                                    boxShadow: snapshot.isDragging ? '0 4px 12px rgba(0,0,0,0.15)' : ''
                                                                }}
                                                            >
                                                                <div className="info">
                                                                    <h4>{item.name}</h4>
                                                                    <p>{formatVND(item.price)}</p>
                                                                </div>
                                                                <Popconfirm 
                                                                    title="Xóa khỏi lịch trình?" 
                                                                    onConfirm={() => handleRemove(item.itineraryId)}
                                                                >
                                                                    <Button type="text" danger icon={<DeleteOutlined />} size="small" />
                                                                </Popconfirm>
                                                            </div>
                                                        )}
                                                    </Draggable>
                                                ))}
                                                {provided.placeholder}
                                            </div>
                                        )}
                                    </Droppable>
                                </div>
                            </Col>
                        );
                    })}
                </Row>
            </DragDropContext>
        </div>
    );
};

export default TabLichTrinh;
