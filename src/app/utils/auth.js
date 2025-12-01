import Cookies from 'js-cookie';

export const authUtils = {
  // Get authentication token from cookies
  getToken: () => {
    return Cookies.get('auth_token');
  },

  // Get user data from cookies
  getUser: () => {
    const userData = Cookies.get('user_data');
    return userData ? JSON.parse(userData) : null;
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!Cookies.get('auth_token');
  },

  // Check if user has specific role
  hasRole: (role) => {
    const user = authUtils.getUser();
    return user?.roles?.includes(role) || false;
  },

  // Logout user
  logout: () => {
    Cookies.remove('auth_token');
    Cookies.remove('user_data');
    window.location.href = '/login';
  },

  // Get auth headers for API calls
  getAuthHeaders: () => {
    const token = authUtils.getToken();
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  }
};