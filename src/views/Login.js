import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/authSlice";
import { useNavigate, Link } from "react-router-dom";
import "../styles/global.css";

function Login() {
  const dispatch = useDispatch();
  const { loading, error: authError, user } = useSelector((state) => state.auth);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();

 
  useEffect(() => {
    setError(null);
  }, [email, password]);
  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);
  useEffect(() => {
    if (authError) {
      setError(authError);
    }
  }, [authError]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }
    
    setError(null);
    
    try {
      
      const result = await dispatch(loginUser({ email, password }));
      
      
      if (loginUser.fulfilled.match(result)) {
       
        return;
      }
      
      if (loginUser.rejected.match(result)) {
        setError(result.payload || 'Login failed. Please try again.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError("An error occurred. Please try again.");
    }
  };

  return (
    <div className="container" style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      padding: '20px'
    }}>
      <div className="card">
        <h2 className="text-center">Welcome Back</h2>
        <p className="text-center mb-4" style={{ color: '#666' }}>Please sign in to continue</p>
        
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
              disabled={loading}
            />
          </div>
          
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label htmlFor="password" style={{ fontWeight: '500' }}>Password</label>
              <Link to="/forgot-password" style={{ fontSize: '14px', color: 'var(--primary-color)', textDecoration: 'none' }}>
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </div>
          
          <button 
            type="submit" 
            className="btn" 
            disabled={loading}
            style={{
              width: '100%',
              marginTop: '24px',
              backgroundColor: loading ? '#ccc' : 'var(--primary-color)'
            }}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        
        <p className="text-center mt-3" style={{ color: '#666' }}>
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: 'var(--primary-color)', textDecoration: 'none' }}>
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
