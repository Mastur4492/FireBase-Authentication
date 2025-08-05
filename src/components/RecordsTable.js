import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Spinner, Alert, Modal } from 'react-bootstrap';
import { ref, onValue, remove } from 'firebase/database';
import { database } from '../firebase';

function RecordsTable({ onEditRecord, refreshTrigger }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState(null);

  useEffect(() => {
    const recordsRef = ref(database, 'records');
    
    const unsubscribe = onValue(recordsRef, (snapshot) => {
      try {
        const data = snapshot.val();
        if (data) {
          const recordsList = Object.keys(data).map(key => ({
            id: key,
            ...data[key]
          }));
          // Sort by timestamp (newest first)
          recordsList.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
          setRecords(recordsList);
        } else {
          setRecords([]);
        }
        setLoading(false);
        setError('');
      } catch (err) {
        setError('Error loading records: ' + err.message);
        setLoading(false);
      }
    }, (error) => {
      setError('Error loading records: ' + error.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [refreshTrigger]);

  const handleDeleteClick = (record) => {
    setRecordToDelete(record);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (recordToDelete) {
      try {
        await remove(ref(database, `records/${recordToDelete.id}`));
        setShowDeleteModal(false);
        setRecordToDelete(null);
      } catch (error) {
        console.error('Error deleting record:', error);
        setError('Error deleting record: ' + error.message);
      }
    }
  };

  const handleDeleteCancel = () => {
    setShowDeleteModal(false);
    setRecordToDelete(null);
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp).toLocaleDateString() + ' ' + new Date(timestamp).toLocaleTimeString();
  };

  if (loading) {
    return (
      <Card className="shadow">
        <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Records</h5>
        </Card.Header>
        <Card.Body className="text-center">
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p className="mt-2">Loading records...</p>
        </Card.Body>
      </Card>
    );
  }

  return (
    <>
      <Card className="shadow">
        <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Records ({records.length})</h5>
        </Card.Header>
        <Card.Body>
          {error && (
            <Alert variant="danger" className="mb-3">
              {error}
            </Alert>
          )}
          
          {records.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-muted">No records found. Add your first record using the form.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <Table striped bordered hover>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Description</th>
                    <th>Created</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((record) => (
                    <tr key={record.id}>
                      <td>{record.name}</td>
                      <td>{record.email}</td>
                      <td>{record.phone}</td>
                      <td>
                        {record.description ? (
                          record.description.length > 50 
                            ? record.description.substring(0, 50) + '...'
                            : record.description
                        ) : 'N/A'}
                      </td>
                      <td>{formatDate(record.timestamp)}</td>
                      <td>
                        <div className="d-flex gap-1">
                          <Button
                            variant="warning"
                            size="sm"
                            onClick={() => onEditRecord(record)}
                          >
                            Edit
                          </Button>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleDeleteClick(record)}
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={handleDeleteCancel}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete the record for "{recordToDelete?.name}"? 
          This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleDeleteCancel}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteConfirm}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default RecordsTable;
