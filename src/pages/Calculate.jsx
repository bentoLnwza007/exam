import React, { useEffect, useState } from 'react';
import { Card, Form, InputNumber, Typography, Divider } from 'antd';

const { Title, Text } = Typography;

export default function Calculate({ weight, setWeight, height, setHeight, result, setResult }) {
  const [bmiStatus, setBmiStatus] = useState({ text: '', color: '' });

  // ฟังก์ชันเช็คเกณฑ์ BMI
  const getStatus = (bmi) => {
    if (bmi < 18.5) return { text: 'น้ำหนักน้อยกว่าเกณฑ์', color: '#1890ff', bg: '#e6f7ff', border: '#91d5ff' };
    if (bmi >= 18.5 && bmi < 24.9) return { text: 'น้ำหนักปกติ (สุขภาพดี)', color: '#52c41a', bg: '#f6ffed', border: '#b7eb8f' };
    if (bmi >= 25 && bmi < 29.9) return { text: 'น้ำหนักเกิน (ท้วม)', color: '#faad14', bg: '#fffbe6', border: '#ffe58f' };
    return { text: 'โรคอ้วน', color: '#f5222d', bg: '#fff1f0', border: '#ffa39e' };
  };

  useEffect(() => {
    if (weight > 0 && height > 0) {
      const bmiValue = (weight / (height ** 2)).toFixed(2);
      setResult(bmiValue);
      setBmiStatus(getStatus(bmiValue));
    } else {
      setResult(null);
    }
  }, [weight, height, setResult]);

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
      <Card 
        style={{ 
          width: '100%', 
          maxWidth: '500px', 
          borderRadius: '16px', // ทำมุมการ์ดให้โค้งมน
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)' // เพิ่มเงาให้การ์ดดูลอยขึ้นมา
        }}
      >
        <Title level={3} style={{ textAlign: 'center', color: '#003a70', marginBottom: '0' }}>
          คำนวณดัชนีมวลกาย (BMI)
        </Title>
        <Divider />
        
        <Form layout="vertical">
          <Form.Item label={<Text strong>น้ำหนัก (กิโลกรัม)</Text>}>
            <InputNumber 
              size="large"
              style={{ width: '100%', borderRadius: '8px' }} 
              value={weight} 
              onChange={(value) => setWeight(value)} 
              min={0} 
              placeholder="ระบุน้ำหนักของคุณ..."
            />
          </Form.Item>
          
          <Form.Item label={<Text strong>ส่วนสูง (เมตร)</Text>}>
            <InputNumber 
              size="large"
              style={{ width: '100%', borderRadius: '8px' }} 
              value={height} 
              onChange={(value) => setHeight(value)} 
              min={0} 
              step={0.01} 
              placeholder="ตัวอย่าง: 1.75"
            />
          </Form.Item>
        </Form>

        {result && (
          <div style={{ 
            marginTop: '30px', 
            textAlign: 'center', 
            padding: '20px', 
            backgroundColor: bmiStatus.bg, 
            border: `1px solid ${bmiStatus.border}`,
            borderRadius: '12px',
            transition: 'all 0.3s ease'
          }}>
            <Text type="secondary" style={{ fontSize: '14px' }}>ผลลัพธ์ BMI ของคุณคือ</Text>
            <div style={{ fontSize: '36px', fontWeight: 'bold', color: bmiStatus.color, margin: '10px 0' }}>
              {result}
            </div>
            <Text strong style={{ fontSize: '16px', color: bmiStatus.color }}>
              เกณฑ์: {bmiStatus.text}
            </Text>
          </div>
        )}
      </Card>
    </div>
  );
}