import React, { useCallback, useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getBackendUrl } from '../../utils/api';
import './Admin.css';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [enquiries, setEnquiries] = useState([]);
  const [unseenCount, setUnseenCount] = useState(0);
  const [loadingEnquiries, setLoadingEnquiries] = useState(true);
  const [enquiryError, setEnquiryError] = useState('');

  const fetchEnquiries = useCallback(async (silent = false) => {
    try {
      if (!silent) {
        setLoadingEnquiries(true);
      }
      const res = await axios.get(`${getBackendUrl()}/api/enquiries`);
      const list = Array.isArray(res.data?.enquiries) ? res.data.enquiries : [];
      const count = typeof res.data?.unseenCount === 'number'
        ? res.data.unseenCount
        : list.filter((item) => !item.isSeen).length;
      setEnquiries(list);
      setUnseenCount(count);
      setEnquiryError('');
    } catch (error) {
      console.error('Error fetching enquiries:', error);
      if (!silent) {
        setEnquiryError('Could not load enquiries from the backend server.');
      }
    } finally {
      if (!silent) {
        setLoadingEnquiries(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchEnquiries(false);

    const backendUrl = getBackendUrl();
    let eventSource = null;

    if (typeof window !== 'undefined' && typeof window.EventSource !== 'undefined') {
      try {
        eventSource = new window.EventSource(`${backendUrl}/api/enquiries/stream`);

        eventSource.addEventListener('init', (event) => {
          try {
            const payload = JSON.parse(event.data);
            if (typeof payload.unseenCount === 'number') {
              setUnseenCount(payload.unseenCount);
            }
          } catch {
            // Ignore malformed SSE payload
          }
        });

        eventSource.addEventListener('enquiry:created', (event) => {
          try {
            const payload = JSON.parse(event.data);
            if (payload.enquiry) {
              setEnquiries((prev) => {
                if (prev.some((item) => item.id === payload.enquiry.id)) {
                  return prev;
                }
                return [payload.enquiry, ...prev];
              });
            }
            if (typeof payload.unseenCount === 'number') {
              setUnseenCount(payload.unseenCount);
            }
          } catch {
            // Ignore malformed SSE payload
          }
        });

        eventSource.addEventListener('enquiry:updated', (event) => {
          try {
            const payload = JSON.parse(event.data);
            if (payload.enquiry) {
              setEnquiries((prev) =>
                prev.map((item) => (item.id === payload.enquiry.id ? payload.enquiry : item))
              );
            }
            if (typeof payload.unseenCount === 'number') {
              setUnseenCount(payload.unseenCount);
            }
          } catch {
            // Ignore malformed SSE payload
          }
        });

        eventSource.addEventListener('enquiry:deleted', (event) => {
          try {
            const payload = JSON.parse(event.data);
            if (payload.id) {
              setEnquiries((prev) => prev.filter((item) => item.id !== payload.id));
            }
            if (typeof payload.unseenCount === 'number') {
              setUnseenCount(payload.unseenCount);
            }
          } catch {
            // Ignore malformed SSE payload
          }
        });
      } catch {
        // Fallback polling keeps enquiries synced cleanly
      }
    }

    const pollInterval = setInterval(() => {
      fetchEnquiries(true);
    }, 10000);

    const handleFocus = () => fetchEnquiries(true);
    window.addEventListener('focus', handleFocus);

    return () => {
      if (eventSource) {
        eventSource.close();
      }
      clearInterval(pollInterval);
      window.removeEventListener('focus', handleFocus);
    };
  }, [fetchEnquiries]);

  const markEnquirySeen = useCallback(async (id) => {
    const target = enquiries.find((item) => item.id === id);
    if (!target || target.isSeen) return;

    const seenTimestamp = new Date().toISOString();
    setEnquiries((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isSeen: true, seenAt: seenTimestamp } : item
      )
    );
    setUnseenCount((prev) => Math.max(0, prev - 1));

    try {
      const res = await axios.patch(`${getBackendUrl()}/api/enquiries/${id}/seen`);
      if (res.data?.enquiry) {
        setEnquiries((prev) =>
          prev.map((item) => (item.id === id ? res.data.enquiry : item))
        );
      }
      if (typeof res.data?.unseenCount === 'number') {
        setUnseenCount(res.data.unseenCount);
      }
    } catch (error) {
      console.error('Error marking enquiry as seen:', error);
      fetchEnquiries(true);
    }
  }, [enquiries, fetchEnquiries]);

  const deleteEnquiry = useCallback(async (id) => {
    try {
      const res = await axios.delete(`${getBackendUrl()}/api/enquiries/${id}`);
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      if (typeof res.data?.unseenCount === 'number') {
        setUnseenCount(res.data.unseenCount);
      }
    } catch (error) {
      console.error('Error deleting enquiry:', error);
    }
  }, []);

  const handleLogout = () => {
    document.cookie = "admin_auth=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    navigate('/admin/login');
  };

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="admin-dashboard-wrapper">
      {/* Mobile Header */}
      <div className="admin-mobile-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <h2 style={{ fontSize: '20px', margin: 0, fontWeight: 400, letterSpacing: '2px', textTransform: 'uppercase' }}>KM Stonex</h2>
          {unseenCount > 0 && (
            <span
              style={{
                backgroundColor: '#9e4736',
                color: '#fff',
                borderRadius: '999px',
                padding: '2px 8px',
                fontSize: '11px',
                fontWeight: 700,
              }}
            >
              {unseenCount} New
            </span>
          )}
        </div>
        <button className="admin-hamburger" onClick={toggleSidebar}>☰</button>
      </div>

      <div className={`admin-overlay ${sidebarOpen ? 'open' : ''}`} onClick={toggleSidebar}></div>

      <div className="admin-dashboard-container">
      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div style={{ padding: '0 20px', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 400, letterSpacing: '2px', textTransform: 'uppercase' }}>
            KM Stonex
          </h2>
          <span style={{ fontSize: '12px', color: '#888' }}>Admin Panel</span>
        </div>

        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <NavLink 
            to="/admin/blogs" 
            onClick={() => setSidebarOpen(false)}
            style={({ isActive }) => ({
              padding: '12px 20px',
              textDecoration: 'none',
              color: isActive ? '#fff' : '#aaa',
              backgroundColor: isActive ? '#333' : 'transparent',
              borderLeft: isActive ? '4px solid white' : '4px solid transparent',
              transition: 'all 0.2s'
            })}
          >
            Blogs
          </NavLink>
          <NavLink 
            to="/admin/products" 
            onClick={() => setSidebarOpen(false)}
            style={({ isActive }) => ({
              padding: '12px 20px',
              textDecoration: 'none',
              color: isActive ? '#fff' : '#aaa',
              backgroundColor: isActive ? '#333' : 'transparent',
              borderLeft: isActive ? '4px solid white' : '4px solid transparent',
              transition: 'all 0.2s'
            })}
          >
            Products
          </NavLink>
          <NavLink 
            to="/admin/royal-gem-stones" 
            onClick={() => setSidebarOpen(false)}
            style={({ isActive }) => ({
              padding: '12px 20px',
              textDecoration: 'none',
              color: isActive ? '#fff' : '#aaa',
              backgroundColor: isActive ? '#333' : 'transparent',
              borderLeft: isActive ? '4px solid white' : '4px solid transparent',
              transition: 'all 0.2s'
            })}
          >
            👑 Royal Gem Stones
          </NavLink>
          <NavLink
            to="/admin/enquiries"
            onClick={() => setSidebarOpen(false)}
            style={({ isActive }) => ({
              padding: '12px 20px',
              textDecoration: 'none',
              color: isActive ? '#fff' : '#aaa',
              backgroundColor: isActive ? '#333' : 'transparent',
              borderLeft: isActive ? '4px solid white' : '4px solid transparent',
              transition: 'all 0.2s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            })}
          >
            <span>Enquiry</span>
            <span
              data-testid="sidebar-unseen-badge"
              title={`${unseenCount} unseen enquiries`}
              style={{
                backgroundColor: unseenCount > 0 ? '#9e4736' : '#333',
                color: '#fff',
                borderRadius: '999px',
                minWidth: '22px',
                height: '22px',
                padding: '0 7px',
                fontSize: '12px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {unseenCount}
            </span>
          </NavLink>
        </nav>

        <div style={{ padding: '20px' }}>
          <button 
            onClick={handleLogout}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: 'transparent',
              color: '#ff4444',
              border: '1px solid #ff4444',
              borderRadius: '4px',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#ff4444';
              e.currentTarget.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = '#ff4444';
            }}
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="admin-main-content">
        <Outlet
          context={{
            enquiries,
            unseenCount,
            loadingEnquiries,
            enquiryError,
            fetchEnquiries,
            markEnquirySeen,
            deleteEnquiry,
          }}
        />
      </main>
      </div>
    </div>
  );
}
