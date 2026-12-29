import React, { useState, useEffect, useRef } from 'react';
import { COMPANY_INFO } from '../utils/constants';
import { useDemand } from '../context/DemandContext';
import EnquiryModal from './EnquiryModal';
import '../styles/FloatingContactDock.css';

export default function FloatingContactDock() {
  const [modalOpen, setModalOpen] = useState(false);
  const [cartPopoverOpen, setCartPopoverOpen] = useState(false);
  const dockRef = useRef(null);
  const { demands, removeDemand, clearDemands } = useDemand();

  useEffect(() => {
    const handleOpenEnquiry = () => setModalOpen(true);
    window.addEventListener('km:open-enquiry', handleOpenEnquiry);
    return () => window.removeEventListener('km:open-enquiry', handleOpenEnquiry);
  }, []);

  useEffect(() => {
    if (!cartPopoverOpen || demands.length === 0) return undefined;
    const handleClickOutside = (e) => {
      if (dockRef.current && !dockRef.current.contains(e.target)) {
        setCartPopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [cartPopoverOpen, demands.length]);

  const itemCount = demands.length;
  const formattedItemsList = demands
    .map((item, idx) => `${idx + 1}. ${item.name}`)
    .join('\n');

  const rawWhatsappMessage = itemCount > 0
    ? `Hi KM Stonex, I have selected ${itemCount} stone${itemCount > 1 ? 's' : ''} and would like to enquire about availability and pricing:\n\n${formattedItemsList}\n\nPlease share details.`
    : "Hi, I'm interested in KM Stonex natural stones and would love to discuss my project requirements.";

  const whatsappUrl = `https://wa.me/91${COMPANY_INFO.phone}?text=${encodeURIComponent(rawWhatsappMessage)}`;

  const emailHref = itemCount > 0
    ? `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
        `Stone Requirement Enquiry (${itemCount} ${itemCount === 1 ? 'Item' : 'Items'}) - KM Stonex`
      )}&body=${encodeURIComponent(
        `Hello KM Stonex Team,\n\nI am interested in the following ${itemCount} stone${itemCount > 1 ? 's' : ''}:\n\n${formattedItemsList}\n\nPlease share slab availability, details, and a quotation.\n`
      )}`
    : `mailto:${COMPANY_INFO.email}`;

  return (
    <>
      <div className="km-floating-dock-wrap" ref={dockRef}>
        {itemCount > 0 && cartPopoverOpen && (
          <div className="km-dock-cart-popover" role="dialog" aria-label="Selected stones">
            <div className="km-dock-cart-popover-head">
              <span>Selected Stones ({itemCount})</span>
              <button
                type="button"
                className="km-dock-cart-clear"
                onClick={clearDemands}
              >
                Clear All
              </button>
            </div>
            <ul className="km-dock-cart-list">
              {demands.map((item) => (
                <li key={item.name} className="km-dock-cart-item">
                  <span className="km-dock-cart-name">{item.name}</span>
                  <button
                    type="button"
                    className="km-dock-cart-remove"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeDemand(item.name)}
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <nav
          className={`km-floating-dock ${itemCount > 0 ? 'has-items' : ''}`}
          aria-label="Quick contact options"
        >
          {itemCount > 0 && (
            <button
              type="button"
              className="km-dock-cart-badge"
              aria-label={`${itemCount} item${itemCount > 1 ? 's' : ''} added — view selected stones`}
              title={`${itemCount} item${itemCount > 1 ? 's' : ''} in your selection`}
              onClick={() => setCartPopoverOpen((prev) => !prev)}
            >
              {itemCount}
            </button>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="km-dock-item km-dock-item-primary"
            aria-label="Chat on WhatsApp"
            title="WhatsApp"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.441-1.273.6-1.446c.153-.166.336-.208.447-.208.111 0 .223 0 .319.006.103.006.246-.04.38.286.14.339.476 1.162.518 1.25.043.087.07.192.013.304-.058.113-.087.184-.173.286-.086.102-.182.222-.258.304-.087.094-.179.197-.077.375.101.176.452.748 1.01 1.246.721.644 1.282.844 1.458.932.176.088.278.074.382-.045.105-.121.452-.524.573-.704.12-.18.24-.15.402-.089.162.06 1.026.483 1.201.571.176.088.293.136.336.212.043.076.043.435-.101.84z" />
              <path d="M12 2C6.477 2 2 6.477 2 12c0 1.763.454 3.42 1.257 4.887l-1.396 5.093 5.215-1.368C8.528 21.4 10.207 21.875 12 21.875c5.522 0 10-4.477 10-10S17.522 2 12 2zm.031 18.066c-1.458 0-2.85-.386-4.089-1.118l-.292-.172-3.036.797.81-2.96-.189-.3A7.857 7.857 0 0 1 4.12 11.94c0-4.364 3.553-7.915 7.918-7.915 4.364 0 7.915 3.55 7.915 7.913s-3.551 7.916-7.917 7.916h-.005z" />
            </svg>
          </a>

          <a
            href={`tel:+91${COMPANY_INFO.phone}`}
            className="km-dock-item"
            aria-label={`Call ${COMPANY_INFO.phone}`}
            title="Call KM Stonex"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z" />
            </svg>
          </a>

          <a
            href={emailHref}
            className="km-dock-item"
            aria-label={`Email ${COMPANY_INFO.email}`}
            title="Email KM Stonex"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm8 7L4.8 6.5 4 8l8 5 8-5-.8-1.5L12 11z" />
            </svg>
          </a>

          <button
            type="button"
            className="km-dock-item"
            aria-label="Open Enquiry Form"
            title="Send Inquiry"
            onClick={() => setModalOpen(true)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm0 2.5L18.5 9H14V4.5zM8 13h8v1.8H8V13zm0 4h5v1.8H8V17zm0-8h3.5v1.8H8V9z" />
            </svg>
          </button>
        </nav>
      </div>

      <EnquiryModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
