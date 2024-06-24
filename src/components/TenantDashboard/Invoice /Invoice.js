
// src/components/Invoice.js
import React, { useState, useEffect } from 'react';
import { fetchInvoices } from '../api'; // Replace with actual API function
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFileInvoice } from '@fortawesome/free-solid-svg-icons'; // Import the Font Awesome icon
import './Invoice.scss'; // Import your SCSS file for styling

const Invoice = () => {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    const getInvoices = async () => {
      try {
        const response = await fetchInvoices(); // Replace with your API call to fetch invoices
        setInvoices(response.data); // Assuming response.data contains an array of invoices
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
