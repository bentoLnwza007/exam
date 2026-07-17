import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Result, Typography } from 'antd';

const { Text } = Typography;

export default function NotFound() {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(7);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    const redirect = setTimeout(() => {
      navigate('/');
    }, 7000);

    return () => {
      clearInterval(timer);
      clearTimeout(redirect);
    };
  }, [navigate]);

  return (
    <div style={{ marginTop: '50px' }}>
      <Result
        status="404"
        title="404"
        subTitle="page not found 404"
        extra={
          <Text type="secondary">
            ระบบจะพากลับไปยังหน้าหลักในอีก {countdown} วินาที...
          </Text>
        }
      />
    </div>
  );
}