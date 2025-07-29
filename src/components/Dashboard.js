import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";
import "../styles/global.css";

function Dashboard() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div className="card" style={{ maxWidth: '800px' }}>
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center'
        }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '20px',
            color: 'white',
            fontSize: '32px',
            fontWeight: 'bold'
          }}>
            {user?.email?.charAt(0).toUpperCase() || 'U'}
          </div>
          
          <h2 className="mb-1">Welcome back, {user?.email || 'User'}!</h2>
          <p className="mb-4" style={{ color: '#666', maxWidth: '500px' }}>
            You have successfully logged in to your dashboard. Here you can manage your account and access all the features.
          </p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '20px',
            width: '100%',
            marginTop: '30px',
            marginBottom: '40px'
          }}>
            <div className="card" style={{ 
              padding: '20px',
              textAlign: 'center',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }} 
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                backgroundColor: 'rgba(74, 144, 226, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 15px',
                color: 'var(--primary-color)'
              }}>
                <span style={{ fontSize: '24px' }}>📊</span>
              </div>
              <h3>Analytics</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>View your account statistics and insights</p>
            </div>
            
            <div className="card" style={{ 
              padding: '20px',
              textAlign: 'center',
              transition: 'transform 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                backgroundColor: 'rgba(74, 144, 226, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 15px',
                color: 'var(--primary-color)'
              }}>
                <span style={{ fontSize: '24px' }}>⚙️</span>
              </div>
              <h3>Settings</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>Customize your account preferences</p>
            </div>
          </div>
          
          <button 
            onClick={handleLogout}
            className="btn"
            style={{
              backgroundColor: '#f5f5f5',
              color: '#333',
              border: '1px solid #ddd',
              marginTop: '20px',
              width: '200px',
              maxWidth: '100%'
            }}
          >
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
