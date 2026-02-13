'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { database } from '@/lib/firebase';
import { ref, push, set, onValue } from 'firebase/database';
import { detectFraud, Transaction, User } from '@/lib/fraudDetection';

export default function UserPage() {
  const router = useRouter();
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userNida, setUserNida] = useState('');
  const [formData, setFormData] = useState({
    amount: '',
    location: '',
    phone: '',
    name: '',
    nida: ''
  });
  const [result, setResult] = useState<{ isFraud: boolean; message: string; reasons?: string[] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [allTransactions, setAllTransactions] = useState<Transaction[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);

  useEffect(() => {
    const userType = localStorage.getItem('userType');
    const storedName = localStorage.getItem('userName');
    const storedPhone = localStorage.getItem('userPhone');
    const storedNida = localStorage.getItem('userNida');
    
    if (userType !== 'user') {
      router.push('/login');
    } else {
      setUserName(storedName || 'User');
      setUserPhone(storedPhone || '');
      setUserNida(storedNida || '');
      
      // Pre-fill form with user's registered info
      setFormData(prev => ({
        ...prev,
        phone: storedPhone || '',
        nida: storedNida || '',
        name: storedName || ''
      }));
    }

    // Load existing transactions and users
    const transactionsRef = ref(database, 'transactions');
    const usersRef = ref(database, 'users');

    const unsubscribeTransactions = onValue(transactionsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setAllTransactions(Object.values(data));
      }
    });

    const unsubscribeUsers = onValue(usersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setAllUsers(Object.values(data));
      }
    });

    return () => {
      unsubscribeTransactions();
      unsubscribeUsers();
    };
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const transactionData = {
      amount: parseFloat(formData.amount),
      location: formData.location,
      phone: formData.phone,
      name: formData.name,
      nida: formData.nida
    };

    // Detect fraud with all historical data
    const fraudResult = detectFraud(transactionData, allTransactions, allUsers);

    // Save to Firebase
    try {
      if (fraudResult.isFraud) {
        // FRAUD DETECTED - Save fraud alert for admin, REJECT transaction
        const fraudAlertsRef = ref(database, 'fraudAlerts');
        const newAlertRef = push(fraudAlertsRef);
        
        await set(newAlertRef, {
          ...transactionData,
          fraudReasons: fraudResult.reasons,
          timestamp: Date.now(),
          id: newAlertRef.key,
          status: 'blocked',
          userId: formData.phone
        });

        // Show error to user
        setResult({
          isFraud: true,
          message: '🔴 TRANSACTION FAILED! Your transaction has been blocked due to suspicious activity.',
          reasons: [] // Don't show reasons to user
        });

        setLoading(false);
        return; // Don't process transaction further
      }

      // SAFE TRANSACTION - Save and process
      const transactionsRef = ref(database, 'transactions');
      const newTransactionRef = push(transactionsRef);
      
      await set(newTransactionRef, {
        ...transactionData,
        isFraud: false,
        fraudReasons: [],
        timestamp: Date.now(),
        id: newTransactionRef.key,
        status: 'success'
      });

      // Show success to user
      setResult({
        isFraud: false,
        message: '🟢 Transaction SUCCESSFUL! Your payment has been processed.',
        reasons: []
      });

      // Reset form
      setFormData(prev => ({
        ...prev,
        amount: '',
        location: ''
      }));
    } catch (error) {
      console.error('Error processing transaction:', error);
      alert('Error processing transaction. Please check Firebase configuration.');
    }

    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">New Transaction</h1>
              <p className="text-gray-600">Welcome, {userName}!</p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Transaction Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount (TZS)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-gray-500 font-semibold">TZS</span>
                <input
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                  className="w-full pl-16 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Dar es Salaam, Kariakoo"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
                readOnly
              />
              <p className="text-xs text-gray-500 mt-1">From your registered account</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                NIDA Number
              </label>
              <input
                type="text"
                value={formData.nida}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
                readOnly
              />
              <p className="text-xs text-gray-500 mt-1">From your registered account</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
                readOnly
              />
              <p className="text-xs text-gray-500 mt-1">From your registered account</p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl disabled:opacity-50"
            >
              {loading ? 'Processing...' : 'Submit Transaction'}
            </button>
          </form>

          {/* Result Display */}
          {result && (
            <div className={`mt-6 p-6 rounded-lg ${
              result.isFraud 
                ? 'bg-red-50 border-2 border-red-500' 
                : 'bg-green-50 border-2 border-green-500'
            }`}>
              <p className={`text-lg font-semibold mb-2 ${
                result.isFraud ? 'text-red-700' : 'text-green-700'
              }`}>
                {result.message}
              </p>
              {result.reasons && result.reasons.length > 0 && (
                <div className="mt-3">
                  <p className="text-sm font-semibold text-red-800 mb-2">Fraud Indicators:</p>
                  <ul className="list-disc list-inside space-y-1">
                    {result.reasons.map((reason, index) => (
                      <li key={index} className="text-sm text-red-700">{reason}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}