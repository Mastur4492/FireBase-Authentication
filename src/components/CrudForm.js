import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Alert } from 'react-bootstrap';
import { ref, push, set, update } from 'firebase/database';
import { database } from '../firebase';

function CrudForm({ editingRecord, setEditingRecord, onRecordSaved }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    if (editingRecord) {
      setFormData({
        name: editingRecord.name || '',
        email: editingRecord.email || '',
        phone: editingRecord.phone || '',
        description: editingRecord.description || ''
      });
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        description: ''
      });
    }
  }, [editingRecord]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: '', type: '' }), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const recordData = {
        ...formData,
        timestamp: Date.now()
      };

      if (editingRecord) {
        // Update existing record
        await update(ref(database, `records/${editingRecord.id}`), recordData);
        showMessage('Record updated successfully!', 'success');
        setEditingRecord(null);
      } else {
        // Create new record
        const newRecordRef = push(ref(database, 'records'));
        await set(newRecordRef, recordData);
        showMessage('Record added successfully!', 'success');
      }

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        description: ''
      });

      if (onRecordSaved) {
        onRecordSaved();
      }
    } catch (error) {
      console.error('Error saving record:', error);
      showMessage('Error saving record: ' + error.message, 'danger');
    }
    
    setLoading(false);
  };

  const handleCancel = () => {
    setEditingRecord(null);
    setFormData({
      name: '',
      email: '',
      phone: '',
      description: ''
    });
  };

  return (
    <Card className="shadow">
      <Card.Header className="bg-primary text-white">
        <h5 className="mb-0">
          {editingRecord ? 'Edit Record' : 'Add New Record'}
        </h5>
      </Card.Header>
      <Card.Body>
        {message.text && (
          <Alert variant={message.type} className="mb-3">
            {message.text}
          </Alert>
        )}
        
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="Enter name"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="Enter email"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Phone</Form.Label>
            <Form.Control
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              required
              placeholder="Enter phone number"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Enter description"
            />
          </Form.Group>

          <div className="d-grid gap-2">
            <Button 
              variant="primary" 
              type="submit" 
              disabled={loading}
            >
              {loading ? 'Saving...' : (editingRecord ? 'Update Record' : 'Add Record')}
            </Button>
            {editingRecord && (
              <Button 
                variant="secondary" 
                type="button" 
                onClick={handleCancel}
              >
                Cancel
              </Button>
            )}
          </div>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default CrudForm;
