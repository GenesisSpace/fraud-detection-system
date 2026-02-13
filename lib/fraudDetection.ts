export interface Transaction {
  id: string;
  amount: number;
  location: string;
  phone: string;
  name: string;
  nida: string;
  timestamp: number;
  isFraud: boolean;
  fraudReasons?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  nida: string;
  createdAt: number;
}

// Advanced fraud detection rules for Tanzania
export function detectFraud(
  transaction: {
    amount: number;
    location: string;
    phone: string;
    name: string;
    nida: string;
  },
  allTransactions: Transaction[] = [],
  allUsers: User[] = []
): { isFraud: boolean; reasons: string[] } {
  const reasons: string[] = [];

  // Rule 1: Structuring - Multiple transactions just under TZS 10,000,000
  if (transaction.amount > 9000000 && transaction.amount < 10000000) {
    // Check if this phone has made similar transactions today
    const today = new Date().setHours(0, 0, 0, 0);
    const todayTransactions = allTransactions.filter(
      t => t.phone === transaction.phone && t.timestamp >= today
    );
    
    if (todayTransactions.length >= 2) {
      reasons.push('Structuring detected: Multiple large transactions to avoid detection');
    }
  }

  // Rule 2: Same phone number used with different NIDA (identity fraud)
  const phoneUsers = allUsers.filter(u => u.phone === transaction.phone);
  if (phoneUsers.length > 0) {
    const differentNida = phoneUsers.some(u => u.nida !== transaction.nida);
    if (differentNida) {
      reasons.push('Phone number used with different NIDA numbers');
    }
  }

  // Rule 3: Same NIDA used with different phone numbers
  const nidaUsers = allUsers.filter(u => u.nida === transaction.nida);
  if (nidaUsers.length > 0) {
    const differentPhone = nidaUsers.some(u => u.phone !== transaction.phone);
    if (differentPhone) {
      reasons.push('NIDA used with different phone numbers');
    }
  }

  // Rule 4: More than 2 transactions per day from same phone
  const today = new Date().setHours(0, 0, 0, 0);
  const todayTransactions = allTransactions.filter(
    t => t.phone === transaction.phone && t.timestamp >= today
  );
  
  if (todayTransactions.length >= 2) {
    reasons.push('Exceeded daily transaction limit (2 transactions)');
  }

  // Rule 5: Same phone, different locations within short time (1 hour)
  const oneHourAgo = Date.now() - (60 * 60 * 1000);
  const recentTransactions = allTransactions.filter(
    t => t.phone === transaction.phone && t.timestamp >= oneHourAgo
  );
  
  if (recentTransactions.length > 0) {
    const differentLocation = recentTransactions.some(
      t => t.location.toLowerCase() !== transaction.location.toLowerCase()
    );
    if (differentLocation) {
      reasons.push('Same phone used in different locations within 1 hour');
    }
  }

  // Rule 6: Very high amounts (> TZS 50,000,000)
  if (transaction.amount > 50000000) {
    reasons.push('Exceptionally high transaction amount');
  }

  // Rule 7: Location contains suspicious keywords
  const suspiciousLocations = ['unknown', 'foreign', 'offshore', 'anonymous'];
  const locationLower = transaction.location.toLowerCase();
  if (suspiciousLocations.some(keyword => locationLower.includes(keyword))) {
    reasons.push('Suspicious location detected');
  }

  // Rule 8: Phone number validation (Tanzania format: 10 digits starting with 0)
  const phoneDigits = transaction.phone.replace(/\D/g, '');
  if (phoneDigits.length !== 10 || !phoneDigits.startsWith('0')) {
    reasons.push('Invalid Tanzania phone number format');
  }

  // Rule 9: NIDA validation (20 digits)
  const nidaDigits = transaction.nida.replace(/\D/g, '');
  if (nidaDigits.length !== 20) {
    reasons.push('Invalid NIDA number (must be 20 digits)');
  }

  // Rule 10: Name validation (too short)
  if (transaction.name.trim().length < 3) {
    reasons.push('Invalid name (too short)');
  }

  return {
    isFraud: reasons.length > 0,
    reasons
  };
}