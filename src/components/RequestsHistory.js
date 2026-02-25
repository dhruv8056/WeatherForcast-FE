import React, { useState } from 'react';
import styled from 'styled-components';
import { BACKEND_BASE_URL } from '../api/weather';

const HistoryContainer = styled.div`
  background: #1e2a47;
  padding: 20px;
  border-radius: 8px;
  margin-top: 24px;
  width: 100%;
  max-width: 900px;
`;

const HistoryTitle = styled.h2`
  margin-bottom: 12px;
`;

const HistoryList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const HistoryItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px;
  border-radius: 6px;
  background: #273b6b;
`;

const HistoryHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
`;

const HistoryLocation = styled.div`
  font-weight: 500;
`;

const HistoryMeta = styled.div`
  font-size: 0.85rem;
  color: #d1d5db;
`;

const ActionsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 6px;
`;

const ActionButton = styled.button`
  padding: 6px 10px;
  font-size: 0.85rem;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  background: #3b82f6;
  color: white;

  &:hover {
    background: #2563eb;
  }
`;

const LinkButton = styled.a`
  padding: 6px 10px;
  font-size: 0.85rem;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  background: #4b5563;
  color: white;
  text-decoration: none;

  &:hover {
    background: #374151;
  }
`;

const EditInputsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
`;

const EditInput = styled.input`
  padding: 6px 8px;
  border-radius: 4px;
  border: none;
  font-size: 0.85rem;
`;

const RequestsHistory = ({ requests, onLoadRequest, onDeleteRequest, onUpdateRequest }) => {
  const [editingId, setEditingId] = useState(null);
  const [editLocation, setEditLocation] = useState('');
  const [editStartDate, setEditStartDate] = useState('');
  const [editEndDate, setEditEndDate] = useState('');

  if (!requests || requests.length === 0) {
    return null;
  }

  const startEditing = (req) => {
    setEditingId(req._id);
    const normalized = req.normalizedLocation || {};
    const baseLocation = req.locationInput || normalized.name || '';
    setEditLocation(baseLocation);

    const from = req.dateFrom ? new Date(req.dateFrom) : null;
    const to = req.dateTo ? new Date(req.dateTo) : null;
    setEditStartDate(from ? from.toISOString().slice(0, 10) : '');
    setEditEndDate(to ? to.toISOString().slice(0, 10) : '');
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditLocation('');
    setEditStartDate('');
    setEditEndDate('');
  };

  const saveEditing = () => {
    if (!editLocation || !editStartDate || !editEndDate) {
      alert('Please enter a location and both dates to update.');
      return;
    }

    onUpdateRequest(editingId, {
      location: editLocation,
      startDate: editStartDate,
      endDate: editEndDate,
    });
    cancelEditing();
  };

  return (
    <HistoryContainer>
      <HistoryTitle>Saved Weather Requests</HistoryTitle>
      <HistoryList>
        {requests.map((req) => {
          const normalized = req.normalizedLocation || {};
          const from = req.dateFrom ? new Date(req.dateFrom) : null;
          const to = req.dateTo ? new Date(req.dateTo) : null;

          return (
            <HistoryItem key={req._id}>
              <HistoryHeader>
                <HistoryLocation>
                  {normalized.name || req.locationInput}{' '}
                  {normalized.country ? `(${normalized.country})` : ''}
                </HistoryLocation>
                <HistoryMeta>
                  {from && to
                    ? `${from.toLocaleDateString()} → ${to.toLocaleDateString()}`
                    : 'No date range'}
                </HistoryMeta>
              </HistoryHeader>
              {editingId === req._id ? (
                <>
                  <EditInputsRow>
                    <EditInput
                      type="text"
                      value={editLocation}
                      onChange={(e) => setEditLocation(e.target.value)}
                      placeholder="Location"
                    />
                    <EditInput
                      type="date"
                      value={editStartDate}
                      onChange={(e) => setEditStartDate(e.target.value)}
                    />
                    <EditInput
                      type="date"
                      value={editEndDate}
                      onChange={(e) => setEditEndDate(e.target.value)}
                    />
                  </EditInputsRow>
                  <ActionsRow>
                    <ActionButton type="button" onClick={saveEditing}>
                      Save update
                    </ActionButton>
                    <ActionButton type="button" onClick={cancelEditing}>
                      Cancel
                    </ActionButton>
                  </ActionsRow>
                </>
              ) : (
                <ActionsRow>
                  <ActionButton type="button" onClick={() => onLoadRequest(req)}>
                    View in dashboard
                  </ActionButton>
                  <ActionButton type="button" onClick={() => startEditing(req)}>
                    Edit
                  </ActionButton>
                  <ActionButton type="button" onClick={() => onDeleteRequest(req._id)}>
                    Delete
                  </ActionButton>
                  {req.googleMapsUrl && (
                    <LinkButton href={req.googleMapsUrl} target="_blank" rel="noreferrer">
                      Open in Google Maps
                    </LinkButton>
                  )}
                  <LinkButton
                    href={`${BACKEND_BASE_URL}/weather-requests/${req._id}/export?format=json`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Export JSON
                  </LinkButton>
                  <LinkButton
                    href={`${BACKEND_BASE_URL}/weather-requests/${req._id}/export?format=csv`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Export CSV
                  </LinkButton>
                  <LinkButton
                    href={`${BACKEND_BASE_URL}/weather-requests/${req._id}/export?format=markdown`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Export Markdown
                  </LinkButton>
                </ActionsRow>
              )}
            </HistoryItem>
          );
        })}
      </HistoryList>
    </HistoryContainer>
  );
};

export default RequestsHistory;

