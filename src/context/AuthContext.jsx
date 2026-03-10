import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionExpiry, setSessionExpiry] = useState(null);

  // Check for existing session on load
  useEffect(() => {
    const storedUser = localStorage.getItem('ecommerce_user');
    const storedExpiry = localStorage.getItem('session_expiry');

    if (storedUser && storedExpiry && parseInt(storedExpiry) > Date.now()) {
      setUser(JSON.parse(storedUser));
      setSessionExpiry(parseInt(storedExpiry));
    }
    setLoading(false);
  }, []);

  // Session Timer Logic
  useEffect(() => {
    if (sessionExpiry) {
      const timer = setInterval(() => {
        if (Date.now() > sessionExpiry) {
          handleLogout();
        }
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [sessionExpiry]);

  const register = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem('ecommerce_users') || '[]');
    if (users.find((u) => u.email === email)) {
      throw new Error('User already exists');
    }
    const newUser = { name, email, password };
    localStorage.setItem('ecommerce_users', JSON.stringify([...users, newUser]));
    return { success: true };
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('ecommerce_users') || '[]');
    const foundUser = users.find((u) => u.email === email && u.password === password);

    if (!foundUser) {
      throw new Error('Invalid credentials');
    }

    const expiryTime = Date.now() + 5 * 60 * 1000; // 5 minutes
    localStorage.setItem('ecommerce_user', JSON.stringify(foundUser));
    localStorage.setItem('session_expiry', expiryTime.toString());
    
    setUser(foundUser);
    setSessionExpiry(expiryTime);
    return { success: true };
  };

  const handleLogout = () => {
    localStorage.removeItem('ecommerce_user');
    localStorage.removeItem('session_expiry');
    setUser(null);
    setSessionExpiry(null);
  };

  const updateProfile = (newName, newEmail, newPassword) => {
    const users = JSON.parse(localStorage.getItem('ecommerce_users') || '[]');
    const updatedUsers = users.map((u) => 
      u.email === user.email 
        ? { ...u, name: newName, email: newEmail, password: newPassword } 
        : u
    );
    localStorage.setItem('ecommerce_users', JSON.stringify(updatedUsers));
    
    const updatedUser = { name: newName, email: newEmail, password: newPassword };
    localStorage.setItem('ecommerce_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, handleLogout, updateProfile, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);