import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Layout, Menu, Typography } from 'antd';
import Home from './pages/Home';
import Calculate from './pages/Calculate';
import FetchApi from './pages/FetchApi';
import NotFound from './pages/NotFound';

const { Header, Content, Footer } = Layout;
const { Text } = Typography;

export default function App() {
  const [weight, setWeight] = useState(0);
  const [height, setHeight] = useState(0);
  const [result, setResult] = useState(null);

  const menuItems = [
    { key: '1', label: <Link to="/">หน้าหลัก</Link> },
    { key: '2', label: <Link to="/calculate">คำนวณ BMI</Link> },
    { key: '3', label: <Link to="/api">สินค้า (API)</Link> }
  ];

  return (
    <Router>
      <Layout style={{ minHeight: '100vh', backgroundColor: '#f0f2f5' }}>
        <Header style={{ 
          display: 'flex', 
          alignItems: 'center', 
          background: 'linear-gradient(90deg, #001529 0%, #003a70 100%)', // ไล่สี Header
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          zIndex: 1
        }}>
          <div style={{ color: '#1890ff', fontSize: '20px', fontWeight: '900', marginRight: '30px', letterSpacing: '1px' }}>
            BMI<span style={{ color: 'white' }}>CALC</span>
          </div>
          <Menu theme="dark" mode="horizontal" defaultSelectedKeys={['1']} items={menuItems} style={{ flex: 1, background: 'transparent' }} />
        </Header>
        
        <Content style={{ padding: '40px 24px', margin: 0, minHeight: 280, display: 'flex', flexDirection: 'column' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route 
              path="/calculate" 
              element={
                <Calculate 
                  weight={weight} setWeight={setWeight} 
                  height={height} setHeight={setHeight} 
                  result={result} setResult={setResult} 
                />
              } 
            />
            <Route path="/api" element={<FetchApi />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Content>

        <Footer style={{ textAlign: 'center', backgroundColor: '#f0f2f5' }}>
          <Text type="secondary">BMI Calculator ©2026 Created with React & Ant Design</Text>
        </Footer>
      </Layout>
    </Router>
  );
}