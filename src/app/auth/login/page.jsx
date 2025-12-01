'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Button,
  TextInput,
  Form,
  FormGroup,
  Checkbox,
  Tile,
  Link,
  InlineLoading,
  ToastNotification,
//   Notification,
} from '@carbon/react';
import { Login, Security, ArrowRight, Notification, BorderFull } from '@carbon/icons-react';
import Cookies from 'js-cookie';

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ show: false, title: '', message: '' });
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await fetch('http://localhost:8080/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: formData.email,
        password: formData.password,
      }),
    });

    if (!response.ok) throw new Error('Login failed');

    const data = await response.json();

    // Store token and user data in cookies
    Cookies.set('auth_token', data.token, { 
      expires: formData.rememberMe ? 7 : 1,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    });

    Cookies.set('user_data', JSON.stringify(data.user), { 
      expires: formData.rememberMe ? 7 : 1,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    });

    // Show success notification
    setNotification({
      show: true,
      title: 'Login Successful',
      message: `Welcome back, ${data.user.username}!`,
      kind: 'success'
    });

    // Redirect based on role
    const userRoles = data.user.roles || [];
    setTimeout(() => {
      if (userRoles.includes('ADMIN')) router.push('/seczim');  // Admin portal
      else if (userRoles.includes('SMI')) router.push('/smi');   // SMI portal
      else router.push('/dashboard');                            // Default/fallback
    }, 1000);

  } catch (error) {
    console.error('Login error:', error);
    setNotification({
      show: true,
      title: 'Login Failed',
      message: 'Invalid email or password. Please try again.',
      kind: 'error'
    });
  } finally {
    setLoading(false);
  }
};


  const closeNotification = () => {
    setNotification({ show: false, title: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F5F0] to-[#FAFAF5] flex items-center justify-center p-6">
      {/* Notification */}
      {notification.show && (
        <div className="fixed top-6 right-6 z-50 min-w-[400px]">
          <ToastNotification
            kind={notification.kind}
            title={notification.title}
            subtitle={notification.message}
            onClose={closeNotification}
            timeout={5000}
          />
        </div>
      )}

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Security className="text-[#8B4513]" size={32} />
            <h1 className="text-2xl font-bold text-black">SECZim</h1>
          </div>
          <h2 className="text-3xl font-semibold text-black mb-2">
            AML/TF System Login
          </h2>
          <p className="text-gray-600">
            Access your compliance dashboard
          </p>
          <BorderFull size={24} className="mx-auto text-[#8B4513]" />
        </div>

        {/* Login Form */}
        <Tile className="bg-white p-8 shadow-lg border border-gray-200">
          <Form onSubmit={handleSubmit} className="space-y-6">
            <FormGroup legendText="">
              <TextInput
                id="email"
                name="email"
                labelText="Email Address"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email"
                required
                autoComplete="email"
                className="mb-4"
              />
              
              <TextInput
                id="password"
                name="password"
                labelText="Password"
                type="password"
                value={formData.password}
                onChange={handleInputChange}
                placeholder="Enter your password"
                required
                autoComplete="current-password"
                className="mb-4"
              />
            </FormGroup>

            <FormGroup legendText="">
              <Checkbox
                id="rememberMe"
                name="rememberMe"
                labelText="Remember me for 7 days"
                checked={formData.rememberMe}
                onChange={handleInputChange}
                className="mb-6"
              />
            </FormGroup>

            <div className="space-y-4">
              <Button
                type="submit"
                kind="primary"
                renderIcon={loading ? undefined : Login}
                className="w-full bg-[#8B4513] hover:bg-[#654321] py-3"
                disabled={loading}
              >
                {loading ? (
                  <InlineLoading description="Signing in..." />
                ) : (
                  <span className="flex items-center justify-center space-x-2">
                    <Login size={20} />
                    <span>Sign in to dashboard</span>
                  </span>
                )}
              </Button>

              <div className="text-center">
                <Link href="/forgot-password" className="text-sm text-[#8B4513] hover:text-[#654321]">
                  Forgot your password?
                </Link>
              </div>
            </div>
          </Form>
        </Tile>

        {/* Footer Links */}
        <div className="text-center mt-6 space-y-3">
          <p className="text-gray-600 text-sm">
            Don't have an account?{' '}
            <Link 
              href="/register" 
              className="text-[#8B4513] hover:text-[#654321] font-medium"
            >
              Request access
            </Link>
          </p>
          
          <div className="pt-4 border-t border-gray-200">
            <Link 
              href="/" 
              className="text-gray-500 hover:text-gray-700 text-sm flex items-center justify-center space-x-1"
            >
              <ArrowRight size={16} className="rotate-180" />
              <span>Back to home page</span>
            </Link>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-8 p-4 bg-[#FFF8F0] border border-[#8B4513] rounded text-center">
          <p className="text-sm text-gray-700">
            <strong>Security Notice:</strong> This is an official SECZim system. 
            Protect your credentials.
          </p>
        </div>
      </div>
    </div>
  );
}