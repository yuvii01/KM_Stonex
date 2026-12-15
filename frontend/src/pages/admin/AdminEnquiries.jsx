import React, { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import './Admin.css';

function formatTimestamp(isoString) {
  if (!isoString) return 'Just now';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Just now';
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatWhatsAppHref(mobileNumber, fullName) {
  const digits = String(mobileNumber || '').replace(/\D/g, '');
  const withCountry = digits.length === 10 ? `91${digits}` : digits;
  const text = encodeURIComponent(
    `Hello ${fullName || ''}, thank you for submitting your stone enquiry on KM Stonex. How may we assist you further?`
  );
  return `https://wa.me/${withCountry}?text=${text}`;
}

export default function AdminEnquiries() {
  const {
    enquiries = [],
    unseenCount = 0,
    loadingEnquiries = false,
    enquiryError = '',
    fetchEnquiries,
    markEnquirySeen,
    deleteEnquiry,
  } = useOutletContext() || {};

  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter === 'unseen' && item.isSeen) return false;
      if (statusFilter === 'seen' && !item.isSeen) return false;
      if (!q) return true;
      return (
        String(item.fullName || '').toLowerCase().includes(q) ||
        String(item.mobileNumber || '').toLowerCase().includes(q) ||
        String(item.requirements || '').toLowerCase().includes(q) ||
        String(item.sourcePage || '').toLowerCase().includes(q)
      );
    });
  }, [enquiries, statusFilter, searchQuery]);

  const handleEnquiryClick = async (enquiry) => {
    setExpandedId((prev) => (prev === enquiry.id ? null : enquiry.id));
    if (!enquiry.isSeen && markEnquirySeen) {
      await markEnquirySeen(enquiry.id);
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm('Delete this enquiry permanently?')) return;
    if (deleteEnquiry) {
      await deleteEnquiry(id);
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Enquiry</h1>
          <p style={{ margin: '6px 0 0', color: '#666', fontSize: '14px' }}>
            Customer enquiries submitted from the floating enquiry form update here automatically.
          </p>
        </div>

        <button
          type="button"
          className="admin-btn admin-btn-secondary"
          onClick={() => fetchEnquiries && fetchEnquiries(false)}
        >
          Refresh Enquiries
        </button>
      </div>

      {/* Summary & Filter Controls */}
      <div className="admin-enquiry-stats">
        <div className="admin-enquiry-stat-card admin-enquiry-stat-unseen">
          <span className="admin-enquiry-stat-label">Unseen Enquiries</span>
          <strong className="admin-enquiry-stat-value" data-testid="unseen-enquiry-count">
            {unseenCount}
          </strong>
        </div>
        <div className="admin-enquiry-stat-card">
          <span className="admin-enquiry-stat-label">Total Enquiries</span>
          <strong className="admin-enquiry-stat-value">{enquiries.length}</strong>
        </div>
        <div className="admin-enquiry-stat-card">
          <span className="admin-enquiry-stat-label">Seen Enquiries</span>
          <strong className="admin-enquiry-stat-value">
            {Math.max(0, enquiries.length - unseenCount)}
          </strong>
        </div>
      </div>

      <div className="admin-enquiry-toolbar">
        <div className="admin-enquiry-filter-tabs" role="tablist" aria-label="Filter enquiries by status">
          <button
            type="button"
            role="tab"
            aria-selected={statusFilter === 'all'}
            className={`admin-enquiry-filter-btn ${statusFilter === 'all' ? 'is-active' : ''}`}
            onClick={() => setStatusFilter('all')}
          >
            All ({enquiries.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={statusFilter === 'unseen'}
            className={`admin-enquiry-filter-btn ${statusFilter === 'unseen' ? 'is-active' : ''}`}
            onClick={() => setStatusFilter('unseen')}
          >
            Unseen ({unseenCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={statusFilter === 'seen'}
            className={`admin-enquiry-filter-btn ${statusFilter === 'seen' ? 'is-active' : ''}`}
            onClick={() => setStatusFilter('seen')}
          >
            Seen ({Math.max(0, enquiries.length - unseenCount)})
          </button>
        </div>

        <input
          type="text"
          className="admin-search-input"
          placeholder="Search by name, mobile, or requirement..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {enquiryError && (
        <div style={{ marginBottom: '16px', padding: '12px 16px', backgroundColor: '#fef2f2', color: '#b42318', border: '1px solid #fecdca', borderRadius: '6px' }}>
          {enquiryError}
        </div>
      )}

      {loadingEnquiries ? (
        <p style={{ color: '#666' }}>Loading enquiries...</p>
      ) : filteredEnquiries.length === 0 ? (
        <div className="admin-form-container" style={{ textAlign: 'center', color: '#666' }}>
          <p style={{ margin: 0 }}>No enquiries match your current filter.</p>
        </div>
      ) : (
        <div className="admin-enquiry-list">
          {filteredEnquiries.map((enquiry) => {
            const isExpanded = expandedId === enquiry.id;
            const isUnseen = !enquiry.isSeen;

            return (
              <div
                key={enquiry.id}
                role="button"
                tabIndex={0}
                aria-expanded={isExpanded}
                className={`admin-enquiry-card ${isUnseen ? 'is-unseen' : 'is-seen'} ${isExpanded ? 'is-expanded' : ''}`}
                onClick={() => handleEnquiryClick(enquiry)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleEnquiryClick(enquiry);
                  }
                }}
              >
                <div className="admin-enquiry-card-top">
                  <div className="admin-enquiry-identity">
                    <span
                      className={`admin-enquiry-status-pill ${isUnseen ? 'is-unseen' : 'is-seen'}`}
                    >
                      {isUnseen ? 'Unseen' : 'Seen'}
                    </span>
                    <h3 className="admin-enquiry-name">{enquiry.fullName}</h3>
                    <span className="admin-enquiry-phone">{enquiry.mobileNumber}</span>
                  </div>

                  <div className="admin-enquiry-meta">
                    <span className="admin-enquiry-date">
                      {formatTimestamp(enquiry.createdAt)}
                    </span>
                    <button
                      type="button"
                      className="admin-btn admin-btn-danger"
                      style={{ padding: '6px 12px', fontSize: '12px' }}
                      onClick={(e) => handleDelete(e, enquiry.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <p className={`admin-enquiry-preview ${isExpanded ? 'is-full' : ''}`}>
                  {enquiry.requirements}
                </p>

                {isExpanded && (
                  <div
                    className="admin-enquiry-details"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="admin-enquiry-detail-meta">
                      <span>
                        <strong>Page:</strong> {enquiry.sourcePage || '/'}
                      </span>
                      {enquiry.seenAt && (
                        <span>
                          <strong>Seen at:</strong> {formatTimestamp(enquiry.seenAt)}
                        </span>
                      )}
                    </div>

                    <div className="admin-enquiry-detail-actions">
                      <a
                        href={`tel:${enquiry.mobileNumber}`}
                        className="admin-btn admin-btn-secondary"
                        style={{ textDecoration: 'none', padding: '8px 14px', fontSize: '13px' }}
                      >
                        Call {enquiry.mobileNumber}
                      </a>
                      <a
                        href={formatWhatsAppHref(enquiry.mobileNumber, enquiry.fullName)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="admin-btn admin-btn-primary"
                        style={{ textDecoration: 'none', padding: '8px 14px', fontSize: '13px' }}
                      >
                        Reply on WhatsApp
                      </a>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
