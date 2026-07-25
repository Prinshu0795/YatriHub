import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('yatri_user_session');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalView, setAuthModalView] = useState('login'); // 'login' | 'register' | 'forgot'
  const [authNotification, setAuthNotification] = useState(null);

  useEffect(() => {
    if (user) {
      localStorage.setItem('yatri_user_session', JSON.stringify(user));
    } else {
      localStorage.removeItem('yatri_user_session');
    }
  }, [user]);

  const openAuthModal = (view = 'login') => {
    setAuthModalView(view);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setAuthModalOpen(false);
  };

  const login = (email, password) => {
    const mockUser = {
      id: 'usr_' + Date.now(),
      name: email.split('@')[0].replace('.', ' '),
      email: email,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
      joinedDate: 'July 2026'
    };
    setUser(mockUser);
    closeAuthModal();
    notify(`Welcome back, ${mockUser.name}! 👋`);
  };

  const register = (name, email, password) => {
    const newUser = {
      id: 'usr_' + Date.now(),
      name: name,
      email: email,
      avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=120&q=80',
      joinedDate: 'July 2026'
    };
    setUser(newUser);
    closeAuthModal();
    notify(`Account created successfully! Welcome to YatriHub, ${name}! 🎉`);
  };

  const logout = () => {
    setUser(null);
    notify('Logged out successfully.');
  };

  const resetPassword = (email) => {
    notify(`Password reset instructions sent to ${email} 📧`);
  };

  const notify = (msg) => {
    setAuthNotification(msg);
    setTimeout(() => setAuthNotification(null), 3500);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        authModalOpen,
        authModalView,
        setAuthModalView,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        logout,
        resetPassword,
        authNotification
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    return {
      user: null,
      isLoggedIn: false,
      authModalOpen: false,
      authModalView: 'login',
      setAuthModalView: () => {},
      openAuthModal: () => {},
      closeAuthModal: () => {},
      login: () => {},
      register: () => {},
      logout: () => {},
      resetPassword: () => {},
      authNotification: null
    };
  }
  return context;
};
