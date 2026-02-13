# Financial Fraud Detection System 🔒🇹🇿

A fraud detection system built for Tanzania with Next.js and Firebase Realtime Database. Designed for college presentation with real-world fraud detection rules.

## Features ✨

### User Interface
- Submit transactions with NIDA validation
- Real-time fraud detection
- Tanzania Shillings (TZS) currency
- Mobile-first responsive design

### Admin Dashboard
- Monitor all transactions in real-time
- User management with NIDA tracking
- Fraud statistics and analytics
- Duplicate phone/NIDA detection
- Visual indicators: 🔴 Red for fraud, 🟢 Green for safe

### Advanced Fraud Detection Rules 🚨

1. **Structuring Detection**: Multiple transactions just under TZS 10,000,000
2. **Identity Fraud**: Same phone number with different NIDA
3. **Account Fraud**: Same NIDA with different phone numbers
4. **Transaction Limit**: Maximum 2 transactions per day per phone
5. **Location Spoofing**: Same phone in different locations within 1 hour
6. **High Amount**: Transactions over TZS 50,000,000
7. **Phone Validation**: Must be 10 digits, Tanzania format (0XXX XXX XXX)
8. **NIDA Validation**: Must be exactly 20 digits
9. **Suspicious Locations**: Keywords like "unknown", "foreign"

## Tech Stack 🛠️

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: Firebase Realtime Database
- **Authentication**: Simple demo login (localStorage)
- **Currency**: Tanzania Shillings (TZS)

## Setup Instructions 📝

### 1. Install Dependencies

```bash
cd fraud-detection
npm install
```

### 2. Firebase Setup

See `FIREBASE_SETUP.md` for detailed instructions.

Quick steps:
1. Create Firebase project
2. Enable Realtime Database (test mode)
3. Copy config to `lib/firebase.ts`

### 3. Run the Application

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Demo Credentials 🔑

### User Login
- **Email**: user@demo.com
- **Password**: user123
- **Access**: Submit transactions

### Admin Login
- **Email**: admin@demo.com
- **Password**: admin123
- **Access**: Dashboard, User Management, Statistics

## How It Works 🎯

### User Flow

1. Login as User
2. Enter transaction details:
   - Amount (TZS)
   - Location (e.g., Dar es Salaam)
   - Phone (10 digits, e.g., 0712345678)
   - NIDA (20 digits)
   - Full Name
3. Submit and see result: 🟢 Safe or 🔴 Fraud
4. If fraud, see specific reasons

### Admin Flow

1. Login as Admin
2. View dashboard with statistics:
   - Total Transactions
   - Fraud Cases
   - Safe Transactions
   - Fraud Percentage
3. Switch between tabs:
   - **Transactions**: See all with fraud reasons
   - **Users**: Manage users, detect duplicates
4. Add new users manually
5. Monitor duplicate phone/NIDA usage

## Example Fraud Scenarios 🔴

### Structuring
- User deposits TZS 9,900,000 (5 times)
- Instead of TZS 50,000,000 once
- System flags as structuring

### Identity Fraud
- Phone 0712345678 used with NIDA A
- Same phone used with NIDA B
- System flags both accounts

### Daily Limit Exceeded
- Phone 0755555555 makes transaction #1
- Same phone makes transaction #2
- Transaction #3 is flagged

### Location Spoofing
- 9:00 AM - Transaction in Dar es Salaam
- 9:30 AM - Transaction in Arusha (same phone)
- System flags impossible travel

## Deployment 🚀

See `DEPLOYMENT.md` for complete guide to:
- Push to GitHub
- Deploy on Vercel
- Configure environment variables
- Get your live URL

Quick deploy:
```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git push origin main

# Deploy on Vercel
# 1. Import GitHub repo
# 2. Set root directory: fraud-detection
# 3. Add Firebase env variables
# 4. Deploy!
```

## Project Structure 📁

```
fraud-detection/
├── app/
│   ├── login/          # Login page (user/admin)
│   ├── user/           # Transaction submission
│   ├── admin/          # Dashboard & user management
│   ├── globals.css     # Tailwind styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home (redirects)
├── lib/
│   ├── firebase.ts     # Firebase config
│   └── fraudDetection.ts  # Fraud detection rules
├── DEPLOYMENT.md       # Deployment guide
├── FIREBASE_SETUP.md   # Firebase setup checklist
├── README.md           # This file
└── package.json
```

## Customization 💡

### Add New Fraud Rules

Edit `lib/fraudDetection.ts`:

```typescript
// Add custom rule
if (transaction.amount > 100000000) {
  reasons.push('Extremely high amount');
}
```

### Change Transaction Limit

In `fraudDetection.ts`, find:
```typescript
if (todayTransactions.length >= 2) {
  reasons.push('Exceeded daily transaction limit (2 transactions)');
}
```

Change `2` to your desired limit.

### Modify Currency

Already set to TZS! Change in `app/user/page.tsx` if needed.

## Database Structure 🗄️

### Transactions
```json
{
  "transactions": {
    "-Abc123": {
      "id": "-Abc123",
      "amount": 5000000,
      "location": "Dar es Salaam",
      "phone": "0712345678",
      "nida": "12345678901234567890",
      "name": "John Doe",
      "isFraud": false,
      "fraudReasons": [],
      "timestamp": 1707825600000
    }
  }
}
```

### Users
```json
{
  "users": {
    "-Def456": {
      "id": "-Def456",
      "name": "John Doe",
      "phone": "0712345678",
      "nida": "12345678901234567890",
      "createdAt": 1707825600000
    }
  }
}
```

## Troubleshooting 🔧

### Transactions Not Saving
1. Check Firebase config in `lib/firebase.ts`
2. Verify database rules are in test mode
3. Check browser console for errors

### NIDA Validation Failing
- NIDA must be exactly 20 digits
- Remove spaces and special characters

### Phone Validation Failing
- Format: 0XXX XXX XXX (10 digits)
- Must start with 0
- Examples: 0712345678, 0655555555

## Security Notes 🔐

### For Demo/Testing (Current)
```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

### For Production
```json
{
  "rules": {
    "transactions": {
      ".read": "auth != null",
      ".write": "auth != null"
    },
    "users": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
```

⚠️ Never use test mode rules in production!

## Presentation Tips 🎤

### Demo Script

1. **Introduction** (1 min)
   - Explain Tanzania fraud problem
   - Show structuring example

2. **User Flow** (2 min)
   - Login as user
   - Create safe transaction (TZS 500,000)
   - Create fraud transaction (TZS 9,900,000)
   - Show fraud reasons

3. **Admin Dashboard** (2 min)
   - Login as admin
   - Show statistics
   - Navigate to Users tab
   - Add new user
   - Show duplicate detection

4. **Fraud Rules** (1 min)
   - Explain each rule
   - Show real-world examples

### Talking Points

- "In Tanzania, fraudsters avoid detection by depositing TZS 9,900,000 multiple times instead of TZS 50,000,000 once"
- "Our system detects when the same NIDA is used with different phones"
- "We track transactions per day to prevent rapid money movement"
- "Location verification prevents simultaneous transactions in different cities"

## Future Enhancements 🚀

- [ ] SMS notifications for fraud
- [ ] Machine learning integration
- [ ] Export reports (PDF/Excel)
- [ ] Mobile app (React Native)
- [ ] Integration with TRA database
- [ ] Facial recognition with NIDA
- [ ] Transaction approval workflow
- [ ] Multi-language support (Swahili)

## License 📄

This project is for educational purposes - College Presentation

## Support 💬

For questions:
- Check `FIREBASE_SETUP.md` for setup issues
- Check `DEPLOYMENT.md` for deployment issues
- Check browser console (F12) for errors
- Verify Firebase Realtime Database is enabled

---

**Built for Tanzania 🇹🇿 | College Presentation 🎓**

Made with ❤️ using Next.js and Firebase