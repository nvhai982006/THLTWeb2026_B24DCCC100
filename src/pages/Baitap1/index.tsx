import React, { useState, useEffect } from 'react';
import { Card, Input, Button, Typography, Space, Alert, message } from 'antd';
import { ReloadOutlined, SendOutlined } from '@ant-design/icons';


const { Title, Text } = Typography;

const Baitap1: React.FC = () => {

const [secretNumber, setSecretNumber] = useState<number>(0);
const [inputValue, setInputValue] = useState<string>('');
const [attempts, setAttempts] = useState<number>(0);
const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'lost'>('playing');
const [feedback, setFeedback] = useState<string>('Hãy nhập một số từ 1 đến 100');

const maxAttempts = 10;


const initGame = () => {
    const random = Math.floor(Math.random() * 100) + 1;
    setSecretNumber(random);
    setAttempts(0);
    setGameStatus('playing');
    setInputValue('');
    setFeedback('Hãy chọn số đúng');
};

useEffect(() => {
    initGame();
}, []);


const handleGuess = () => {
    if (inputValue.trim() === '') {
    message.warning('Bạn chưa nhập gì cả! Vui lòng nhập một số nguyên.');
    return;
    }

    if (!/^\d+$/.test(inputValue)) {
    message.warning('Lỗi: Giá trị nhập vào không phải là số nguyên dương! (Vui lòng không nhập chữ, dấu cách hoặc số thập phân)');
    return;
    }

    const guess = parseInt(inputValue);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
    message.warning('Vui lòng nhập số hợp lệ từ 1 - 100!');
    return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (guess === secretNumber) {
    setFeedback('Chúc mừng! Bạn đã đoán đúng!');
    setGameStatus('won');
    } else if (newAttempts >= maxAttempts) {
    setFeedback(`Bạn đã hết lượt! Số đúng là [${secretNumber}].`);
    setGameStatus('lost');
    } else {
    if (guess < secretNumber) {
        setFeedback('Bạn đoán quá thấp!');
    } else {
        setFeedback('Bạn đoán quá cao!');
    }
    }
    setInputValue('');
};

return (
    <div style={{ padding: '30px', display: 'flex', justifyContent: 'center' }}>
    <Card
        style={{ width: 450, textAlign: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
        title={<Title level={3}>Trò Chơi Đoán Số</Title>}
    >
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
        <Alert
            message={feedback}
            type={gameStatus === 'won' ? 'success' : gameStatus === 'lost' ? 'error' : 'info'} 

        />

        <Text strong>Số lượt đã dùng: {attempts} / {maxAttempts}</Text>

        <Input
            type="number"
            placeholder="Nhập số của bạn..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onPressEnter={handleGuess}
            disabled={gameStatus !== 'playing'}
            size="large"
        />

        <Button
            type="primary"
            onClick={handleGuess}
            disabled={gameStatus !== 'playing'}
            block
            size="large"
        >
            Đoán số
        </Button>

        {gameStatus !== 'playing' && (
            <Button
            onClick={initGame} 
            block
            danger
            >
            Chơi lại
            </Button>
        )}
        </Space>
    </Card>
    </div>
);
};

export default Baitap1;