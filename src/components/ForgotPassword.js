import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    
    if (!email) {
      setError("Please enter your email address");
      return;
    }

    setIsLoading(true);
    
    try {
      // In a real app, you would make an API call here
      // For demo, we'll just simulate sending an email
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setEmailSent(true);
      setMessage("If an account exists with this email, you will receive a password reset link.");
    } catch (err) {
      setError(err.message || "Failed to send reset email. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (emailSent) {
    return (
      <div className="container" style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        minHeight: '100vh',
        padding: '20px'
      }}>
        <div className="card">
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              backgroundColor: 'rgba(46, 204, 113, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
              color: '#2ecc71',
              fontSize: '28px'
            }}>
              ✓
            </div>
            <h2>Check Your Email</h2>
            <p style={{ color: '#666', margin: '20px 0' }}>
              {message}
            </p>
            <button 
              onClick={() => navigate("/")}
              className="btn"
              style={{
                width: '100%',
                marginTop: '20px',
                backgroundColor: 'var(--primary-color)'
              }}
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      padding: '20px'
    }}>
      <div className="card">
        <h2 className="text-center">Reset Password</h2>
        <p className="text-center mb-4" style={{ color: '#666' }}>
          Enter your email and we'll send you a link to reset your password
        </p>
        
        {error && (
          <div style={{
            backgroundColor: 'rgba(231, 76, 60, 0.1)',
            color: 'var(--error-color)',
            padding: '12px',
            borderRadius: 'var(--border-radius)',
            marginBottom: '20px',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Email</label>
            <input
              id="email"
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <button 
            type="submit" 
            className="btn" 
            disabled={isLoading}
            style={{
              width: '100%',
              marginTop: '24px',
              backgroundColor: isLoading ? '#ccc' : 'var(--primary-color)'
            }}
          >
            {isLoading ? 'Sending...' : 'Send Reset Link'}
          </button>
        </form>
        
        <p className="text-center mt-3" style={{ color: '#666' }}>
          Remember your password?{' '}
          <Link to="/" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
