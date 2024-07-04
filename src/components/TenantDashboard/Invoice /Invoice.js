
import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileInvoice } from '@fortawesome/free-solid-svg-icons'; // Import the Font Awesome icon
import './Invoice.scss'; // Import your SCSS file for styling

const Invoice = () => {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    const getInvoices = async () => {
      try {
        const response = await fetch('http://127.0.0.1:5555/invoices'); // Replace with your actual API endpoint
        const data = await response.json();
        setInvoices(data); // Assuming response contains an array of invoices
      } catch (error) {
        console.error('Error fetching invoices:', error);
      }
    };

    getInvoices();
  }, []);

  return (
    <div className="invoices">
      <h2><FontAwesomeIcon icon={faFileInvoice} className="invoice-icon" /> Invoices</h2>
      {invoices.length === 0 ? (
        <p>No invoices available</p>
      ) : (
        <div className="invoice-list">
          {invoices.map((invoice) => (
            <div key={invoice.id} className="invoice-item">
              <p><strong>Invoice ID:</strong> {invoice.id}</p>
              <p><strong>Date:</strong> {invoice.date}</p>
              <p><strong>Amount:</strong> ${invoice.amount}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Invoice;
