import React, { useState } from 'react';

const people = [
  {
    name: 'Aarav Mehta',
    roll: 101,
    country: 'India',
    email: 'aarav.mehta@example.com',
  },
  {
    name: 'Emily Johnson',
    roll: 102,
    country: 'USA',
    email: 'emily.johnson@example.com',
  },
  {
    name: 'Liam Wong',
    roll: 103,
    country: 'Singapore',
    email: 'liam.wong@example.com',
  },
  {
    name: 'Sofia Rossi',
    roll: 104,
    country: 'Italy',
    email: 'sofia.rossi@example.com',
  },
  {
    name: 'Rajesh Kumar',
    roll: 105,
    country: 'India',
    email: 'rajesh.kumar@example.com',
  },
  {
    name: 'Olivia Brown',
    roll: 106,
    country: 'UK',
    email: 'olivia.brown@example.com',
  },
  {
    name: 'Daniel Kim',
    roll: 107,
    country: 'South Korea',
    email: 'daniel.kim@example.com',
  },
  {
    name: 'Mia García',
    roll: 108,
    country: 'Spain',
    email: 'mia.garcia@example.com',
  },
  {
    name: 'Arjun Singh',
    roll: 109,
    country: 'India',
    email: 'arjun.singh@example.com',
  },
];

const App = () => {
  const [data, setData] = useState(people);
  const [sort, setSort] = useState({ key: null, direction: 'asc' });

  function handleEdit(key) {
    let direction = 'asc';
    if (sort.key === key && sort.direction === 'asc') {
      direction = 'desc';
    }
    setSort({ key, direction });

    const sortData = [...data].sort((a, b) => {
      if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
      if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
      return 0;
    });
    setData(sortData);
  }

  return (
    <table>
      <thead>
        <tr>
          <th onClick={() => handleEdit('name')}>Name</th>
          <th onClick={() => handleEdit('roll')}>Roll</th>
          <th onClick={() => handleEdit('country')}>Country</th>
          <th onClick={() => handleEdit('email')}>Email</th>
        </tr>
      </thead>

      <tbody>
        {data.map((item, i) => (
          <tr key={i}>
            <td>{item.name}</td>
            <td>{item.roll}</td>
            <td>{item.country}</td>
            <td>{item.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default App;
