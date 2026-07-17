import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Image, Spin } from 'antd';

export default function FetchApi() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <Row gutter={[16, 16]}>
      {products.map((product) => (
        <Col xs={24} sm={12} md={8} key={product.id}>
          <Card
            hoverable
            cover={
              <div style={{ padding: '20px', textAlign: 'center' }}>
                <Image src={product.image} height={200} style={{ objectFit: 'contain' }} />
              </div>
            }
            style={{ height: '100%' }}
          >
            <Card.Meta 
              title={product.title} 
              description={<span style={{ color: '#ff4d4f' }}>${product.price}</span>} 
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
}