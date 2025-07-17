import React, { useState, useEffect } from 'react';

const Age = () => {
  const [age, setAge] = useState();

  const tick = () => {
    const divisor = 1000 * 60 * 60 * 24 * 365.2421897; // ms in an average year
    const birthTime = new Date('2002-01-20T09:24:00');
    setAge(((Date.now() - birthTime) / divisor).toFixed(11));
  };

  useEffect(() => {
    const timer = setInterval(() => tick(), 25);
    return () => {
      clearInterval(timer);
    };
  }, []);
  return <>{age}</>;
};

const data = [
  {
    key: 'age',
    label: 'Current age',
    value: <Age />,
  },
  {
    key: 'countries',
    label: 'Countries visited',
    value: 13,
  },
  {
    key: 'location',
    label: 'Current city',
    value: 'Washington, DC',
  },
  {
    key: 'location',
    label: '#1 Hobby',
    value: 'Cooking',
  },
  {
    key: 'location',
    label: 'Bench Press Weight',
    value: '245 lb',
  },
];

export default data;
