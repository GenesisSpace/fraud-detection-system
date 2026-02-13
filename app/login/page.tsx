'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { database } from '@/lib/firebase';
import { ref, onValue } from 'firebase/database';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState<'user' | 'admin'>('user');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Admin login (uses email)
    if (userType === 'admin' && phone === 'admin@demo.com' && password === 'admin123') {
      localStorage.setItem('userType', 'admin');
      localStorage.setItem('userName', 'Admin');
      router.push('/admin');
      setLoading(false);
      return;
    }

    // User login - check database using phone number
    if (userType === 'user') {
      try {
        const usersRef = ref(database, 'users');
        const snapshot = await new Promise<any>((resolve) => {
          onValue(usersRef, resolve, { onlyOnce: true });
        });

        const users = snapshot.val();
        if (users) {
          const usersList = Object.values(users) as any[];
          const foundUser = usersList.find(
            (u: any) => u.phone === phone && u.password === password
          );

          if (foundUser) {
            localStorage.setItem('userType', 'user');
            localStorage.setItem('userName', foundUser.name);
            localStorage.setItem('userPhone', foundUser.phone);
            localStorage.setItem('userNida', foundUser.nida);
            localStorage.setItem('userEmail', foundUser.email);
            router.push('/user');
            setLoading(false);
            return;
          }
        }

        alert('Invalid phone number or password!');
        setLoading(false);
      } catch (error) {
        console.error('Login error:', error);
        alert('Login failed. Please try again.');
        setLoading(false);
      }
      return;
    }

    alert('Invalid credentials!');
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-block p-3 bg-blue-600 rounded-full mb-4">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Fraud Detection System</h1>
          <p className="text-gray-600 mt-2">Login to continue</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              User Type
            </label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setUserType('user')}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                  userType === 'user'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                👤 User
              </button>
              <button
                type="button"
                onClick={() => setUserType('admin')}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                  userType === 'admin'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                🔐 Admin
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {userType === 'user' ? 'Phone Number' : 'Email'}
            </label>
            <input
              type={userType === 'user' ? 'tel' : 'email'}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder={userType === 'user' ? '07XX XXX XXX' : 'Enter your email'}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Don't have an account?{' '}
            <button
              onClick={() => router.push('/register')}
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              Register here
            </button>
          </p>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm font-semibold text-blue-800 mb-2">Demo Admin Login:</p>
          <p className="text-xs text-blue-700">
            <strong>Admin:</strong> admin@demo.com / admin123
          </p>
        </div>
      </div>
    </div>
  );
}