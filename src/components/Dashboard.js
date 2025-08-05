import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Header from './Header';
import CrudForm from './CrudForm';
import RecordsTable from './RecordsTable';

function Dashboard() {
  const [editingRecord, setEditingRecord] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleEditRecord = (record) => {
    setEditingRecord(record);
  };

  const handleRecordSaved = () => {
    // Trigger refresh of records table
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
      <Header />
      <Container className="py-4">
        <Row>
          <Col lg={4} className="mb-4">
            <CrudForm 
              editingRecord={editingRecord}
              setEditingRecord={setEditingRecord}
              onRecordSaved={handleRecordSaved}
            />
          </Col>
          <Col lg={8}>
            <RecordsTable 
              onEditRecord={handleEditRecord}
              refreshTrigger={refreshTrigger}
            />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Dashboard;
