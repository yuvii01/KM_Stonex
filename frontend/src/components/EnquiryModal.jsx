import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import { getBackendUrl } from '../utils/api';
import { useDemand } from '../context/DemandContext';

export default function EnquiryModal({ isOpen, onClose }) {
  const location = useLocation();
  const { demands } = useDemand();
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [requirements, setRequirements] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    if (demands.length > 0) {
      const list = demands.map((item, idx) => `${idx + 1}. ${item.name}`).join('\n');
      setRequirements((prev) => {
        if (prev && !prev.startsWith('Selected stones')) return prev;
        return `Selected stones (${demands.length}):\n${list}\n\n`;
      });
    } else {
      setRequirements((prev) => (prev.startsWith('Selected stones') ? '' : prev));
    }
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, demands]);

  if (!isOpen) return null;

  const resetAndClose = () => {
    setErrorMsg('');
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = fullName.trim();
    const cleanMobile = mobileNumber.trim();
    const cleanReq = requirements.trim();
    const digitsOnly = cleanMobile.replace(/\D/g, '');

    if (!cleanName) {
      setErrorMsg('Please enter your Full Name.');
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setErrorMsg('Please enter a valid 10-digit Mobile Number.');
      return;
    }
    if (!cleanReq) {
      setErrorMsg('Please describe your stone requirements.');
      return;
    }

    setSubmitting(true);
    try {
      const backendUrl = getBackendUrl();
      await axios.post(`${backendUrl}/api/enquiries`, {
        fullName: cleanName,
        mobileNumber: cleanMobile,
        requirements: cleanReq,
        sourcePage: location.pathname + (location.search || ''),
      });
      setSubmitted(true);
      setFullName('');
      setMobileNumber('');
      setRequirements('');
    } catch (err) {
      const serverMsg = err?.response?.data?.message;
      setErrorMsg(serverMsg || 'Could not submit enquiry right now. Please try again or reach us via WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="km-enquiry-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="km-enquiry-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="km-enquiry-card">
        <button
          type="button"
          className="km-enquiry-close"
          aria-label="Close enquiry modal"
          onClick={resetAndClose}
        >
          &times;
        </button>

        {!submitted ? (
          <>
            <h2 id="km-enquiry-title" className="km-enquiry-heading gsap-heading-animated">
              Get Stone &amp; Marble Details
            </h2>

            <form className="km-enquiry-form" onSubmit={handleSubmit} noValidate>
              <div className="km-enquiry-field">
                <label htmlFor="km-enquiry-name" className="km-enquiry-label">
                  Full Name <span className="km-enquiry-required">*</span>
                </label>
                <input
                  id="km-enquiry-name"
                  type="text"
                  className="km-enquiry-input"
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="km-enquiry-field">
                <label htmlFor="km-enquiry-mobile" className="km-enquiry-label">
                  Mobile Number <span className="km-enquiry-required">*</span>
                </label>
                <input
                  id="km-enquiry-mobile"
                  type="tel"
                  className="km-enquiry-input"
                  placeholder="10-digit Mobile Number"
                  value={mobileNumber}
                  onChange={(e) => setMobileNumber(e.target.value)}
                  required
                />
              </div>

              <div className="km-enquiry-field">
                <label htmlFor="km-enquiry-requirements" className="km-enquiry-label">
                  Your requirements <span className="km-enquiry-required">*</span>
                </label>
                <textarea
                  id="km-enquiry-requirements"
                  className="km-enquiry-textarea"
                  rows={3}
                  placeholder="Example: flooring for home, approx area, city, or any question"
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  required
                />
              </div>

              {errorMsg && <p className="km-enquiry-error" role="alert">{errorMsg}</p>}

              <div className="km-enquiry-submit-wrap">
                <button
                  type="submit"
                  className="km-enquiry-submit"
                  disabled={submitting}
                >
                  <span>{submitting ? 'Submitting...' : 'SUBMIT ENQUIRY'}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </button>
              </div>
            </form>

            <p className="km-enquiry-trust">
              <span aria-hidden="true">&#128274;</span> We respond personally. No spam. No sales pressure.
            </p>
          </>
        ) : (
          <div className="km-enquiry-success-box">
            <div className="km-enquiry-success-icon" aria-hidden="true">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h2 id="km-enquiry-title" className="km-enquiry-success-title gsap-heading-animated">
              Enquiry Submitted
            </h2>
            <p className="km-enquiry-success-text">
              Thank you for reaching out to KM Stonex. Your enquiry has been saved and our team will contact you shortly.
            </p>
            <button type="button" className="km-enquiry-submit" onClick={resetAndClose}>
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
