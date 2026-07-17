import React from 'react';
import { Card, Typography } from 'antd';

const { Title, Text } = Typography;

export default function Home() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '50px' }}>
      <Card style={{ width: '100%', maxWidth: '600px', textAlign: 'center' }}>
        <Title level={2}>การคำนวนดัชนีมวลกาย</Title>
        <Text style={{ fontSize: '18px' }}>
          สูตรมีดังนี้ ดัชนีมวลกาย = น้ำหนัก(kg) / ส่วนสูง(m)**2
        </Text>
      </Card>
    </div>
  );
}