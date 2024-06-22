// src/components/PendingTransactions.js
import React, { useEffect, useState } from 'react';
import { fetchPendingTransactions } from '../api';

const PendingTransactions = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    const getTransactions = async () => {
      const response = await fetchPendingTransactions();
      setTransactions(response.data);
    };
    getTransactions();
  }, []);

  return (
    <div className="pending-transactions">
      <h2>Pending Transactions</h2>
      <table>
        <thead>
          <tr>
            <th>Tenant</th>
            <th>Amount</th>
            <th>Due Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td>{transaction.tenant}</td>
              <td>{transaction.amount}</td>
              <td>{transaction.dueDate}</td>
              <td>{transaction.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PendingTransactions;
