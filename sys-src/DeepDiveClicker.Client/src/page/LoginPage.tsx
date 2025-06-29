import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContextType";

export const LoginPage: React.FC = () => {
  const { login, register, error, clearError, isLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [validationError, setValidationError] = useState('');

  // Clear errors when component mounts
  useEffect(() => {
    clearError();
  }, [clearError]);

  const validateForm = (): boolean => {
    if (!formData.username.trim()) {
      setValidationError('Username is required');
      return false;
    }
    
    if (!formData.email.trim()) {
      setValidationError('Email is required');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setValidationError('Please enter a valid email address');
      return false;
    }

    setValidationError('');
    return true;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const success = await login(formData.username, formData.email);
      if (!success) {
        console.log('Login failed');
      }
    } catch (err) {
      setValidationError('An unexpected error occurred during login');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      const success = await register(formData.username, formData.email);
      if (!success) {
        console.log('Registration failed');
      }
    } catch (err) {
      console.log(err);
      
      setValidationError('An unexpected error occurred during registration');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear validation error when user starts typing
    if (validationError) {
      setValidationError('');
    }
    if (error) {
      clearError();
    }
  };

  const currentError = validationError || error;
  const isSubmitting = loading || isLoading;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #3b82f6, #1e40af, #1e3a8a)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '12px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        padding: '32px',
        width: '100%',
        maxWidth: '400px'
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ fontSize: '48px', marginBottom: '8px' }}>🐟</div>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', margin: 0 }}>
            Deep Dive Clicker
          </h1>
          <p style={{ color: '#6b7280', margin: '8px 0 0 0' }}>
            Enter your details to start playing
          </p>
        </div>

        {/* Form */}
        <div>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              display: 'block', 
              fontSize: '14px', 
              fontWeight: '500', 
              color: '#374151', 
              marginBottom: '4px' 
            }}>
              Username
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              disabled={isSubmitting}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '16px',
                outline: 'none',
                boxSizing: 'border-box',
                opacity: isSubmitting ? 0.7 : 1
              }}
              placeholder="Enter your username"
              required
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={{ 
              display: 'block', 
              fontSize: '14px', 
              fontWeight: '500', 
              color: '#374151', 
              marginBottom: '4px' 
            }}>
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              disabled={isSubmitting}
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #d1d5db',
                borderRadius: '6px',
                fontSize: '16px',
                outline: 'none',
                boxSizing: 'border-box',
                opacity: isSubmitting ? 0.7 : 1
              }}
              placeholder="Enter your email"
              required
            />
          </div>

          {/* Error Display */}
          {currentError && (
            <div style={{ 
              color: currentError.includes('successful') ? '#059669' : '#dc2626',
              fontSize: '14px', 
              marginBottom: '16px',
              padding: '8px',
              background: currentError.includes('successful') ? '#ecfdf5' : '#fef2f2',
              border: `1px solid ${currentError.includes('successful') ? '#a7f3d0' : '#fecaca'}`,
              borderRadius: '4px'
            }}>
              {currentError}
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
            <button
              type="button"
              onClick={handleLogin}
              disabled={isSubmitting}
              style={{
                flex: 1,
                background: isSubmitting ? '#9ca3af' : '#2563eb',
                color: 'white',
                padding: '12px 16px',
                borderRadius: '6px',
                border: 'none',
                fontSize: '16px',
                fontWeight: '500',
                cursor: isSubmitting ? 'not-allowed' : 'pointer'
              }}
            >
              {isSubmitting ? 'Logging in...' : 'Login'}
            </button>
            
            <button
              type="button"
              onClick={handleRegister}
              disabled={isSubmitting}
              style={{
                flex: 1,
                background: isSubmitting ? '#9ca3af' : '#059669',
                color: 'white',
                padding: '12px 16px',
                borderRadius: '6px',
                border: 'none',
                fontSize: '16px',
                fontWeight: '500',
                cursor: isSubmitting ? 'not-allowed' : 'pointer'
              }}
            >
              {isSubmitting ? 'Registering...' : 'Register'}
            </button>
          </div>
        </div>

        {/* Info Box */}
        <div style={{
          marginTop: '20px',
          padding: '12px',
          background: '#f3f4f6',
          borderRadius: '6px',
          fontSize: '12px',
          color: '#6b7280',
          textAlign: 'center'
        }}>
          <strong>Welcome to Deep Dive Clicker!</strong><br />
          <span style={{ color: '#2563eb' }}>Login</span> if you have an account, or <span style={{ color: '#059669' }}>Register</span> to create a new one.<br />
          Your progress will be saved securely on our servers.
        </div>
      </div>
    </div>
  );
};

export default LoginPage;