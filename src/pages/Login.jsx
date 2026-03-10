import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Loader2 } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="h-screen w-screen flex justify-center items-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">

    <div className="bg-white rounded-2xl shadow-2xl p-8 w-[400px]">
      
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <Lock className="w-8 h-8 text-white" />
        </div>

        <h2 className="text-3xl font-bold text-gray-800">
          Welcome Back
        </h2>

        <p className="text-gray-500 mt-2">
          Sign in to your account
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="text-sm text-gray-700 font-medium">
            <Mail className="inline w-4 h-4 mr-1" />
            Email Address
          </label>

          <input
            type="email"
            required
            className="w-full mt-2 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label className="text-sm text-gray-700 font-medium">
            <Lock className="inline w-4 h-4 mr-1" />
            Password
          </label>

          <input
            type="password"
            required
            className="w-full mt-2 px-4 py-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white py-3 rounded-lg hover:opacity-90 flex justify-center items-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Signing In...
            </>
          ) : (
            "Sign In"
          )}
        </button>

      </form>

      <p className="text-center mt-6 text-sm">
        Don't have an account?{" "}
        <Link to="/register" className="text-indigo-600 font-semibold">
          Create Account
        </Link>
      </p>

    </div>

  </div>
);
        
        
            
};

export default Login;