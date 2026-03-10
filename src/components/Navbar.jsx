import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, User, LogOut, Package } from 'lucide-react';

const Navbar = () => {
  const { user, handleLogout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    handleLogout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 w-full">
      <div className="w-full px-125">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-8">
            <Link to="/dashboard" className="text-2xl font-bold text-indigo-600 flex items-center gap-2">
              <Package className="w-6 h-6" /> ShopDash
            </Link>
            <div className="hidden md:flex space-x-6">
              <Link to="/dashboard/products" className="text-gray-700 hover:text-indigo-600">Products</Link>
              <Link to="/dashboard/cart" className="text-gray-700 hover:text-indigo-600">Cart</Link>
              <Link to="/dashboard/profile" className="text-gray-700 hover:text-indigo-600">Profile</Link>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/dashboard/cart" className="relative p-2 text-gray-600 hover:text-indigo-600">
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Link>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-600 hidden sm:block">
                Hi, {user?.name}
              </span>
              <button 
                onClick={handleLogoutClick}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;