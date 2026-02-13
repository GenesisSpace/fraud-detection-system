# QUICK SETUP GUIDE 🚀

## Step-by-Step Setup (5 Minutes)

### 1️⃣ Install Node.js
Make sure you have Node.js installed (version 18 or higher)
- Download from: https://nodejs.org/

### 2️⃣ Install Project Dependencies
```bash
cd fraud-detection
npm install
```

### 3️⃣ Setup Firebase

**A. Create Firebase Project**
1. Go to https://console.firebase.google.com/
2. Click "Add project"
3. Enter project name (e.g., "fraud-detection-demo")
4. Disable Google Analytics (optional)
5. Click "Create project"

**B. Enable Realtime Database**
1. In Firebase Console, click "Realtime Database" in left menu
2. Click "Create Database"
3. Select location (e.g., United States)
4. Start in **TEST MODE** (important for demo)
5. Click "Enable"

**C. Get Configuration**
1. Click the gear icon ⚙️ > Project Settings
2. Scroll down to "Your apps"
3. Click the web icon (</>)
4. Register app (give it a name)
5. **COPY** the firebaseConfig object

**D. Update Your Code**
Open `lib/firebase.ts` and replace the config:

```typescript
const firebaseConfig = {
  apiKey: "PASTE_YOUR_API_KEY_HERE",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 4️⃣ Run the Application
```bash
npm run dev
```

### 5️⃣ Open Browser
Go to: http://localhost:3000

---

## Demo Flow for Presentation 🎬

### Part 1: User Login & Transaction
1. Login as User:
   - Email: user@demo.com
   - Password: user123

2. Create SAFE transaction:
   - Amount: 500
   - Location: New York
   - Phone: 1234567890
   - Name: John Doe
   - ✅ Result: 🟢 SAFE

3. Create FRAUD transaction:
   - Amount: 15000
   - Location: Unknown
   - Phone: 123
   - Name: X
   - ⚠️ Result: 🔴 FRAUD DETECTED

### Part 2: Admin Dashboard
1. Logout from user
2. Login as Admin:
   - Email: admin@demo.com
   - Password: admin123

3. Show Dashboard:
   - Total Transactions: 2
   - Fraud Cases: 1
   - Safe Transactions: 1
   - Fraud Percentage: 50%

4. Show real-time table with all transactions

---

## Troubleshooting 🔧

### Problem: "npm install" fails
**Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Problem: Firebase errors in console
**Solution**: 
1. Check if Realtime Database is enabled
2. Verify database rules are in TEST MODE
3. Double-check your config in `lib/firebase.ts`

### Problem: Transactions not saving
**Solution**: 
1. Open browser console (F12)
2. Check for Firebase errors
3. Verify database URL includes `-default-rtdb`

### Problem: Page shows "Module not found"
**Solution**: Make sure all dependencies are installed with `npm install`

---

## Firebase Database Rules (Test Mode)

Your rules should look like this:
```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

⚠️ **Note**: This is for DEMO only. Never use in production!

---

## Presentation Talking Points 💬

1. **Introduction**
   - "This is a simple fraud detection system for financial transactions"
   - "Built with Next.js and Firebase for real-time updates"

2. **User Interface**
   - "Users can submit transactions with amount, location, phone, and name"
   - "System automatically analyzes each transaction"

3. **Fraud Detection Logic**
   - "Uses rule-based detection"
   - "Flags high amounts, suspicious locations, invalid phone numbers"
   - "Simple but effective for demonstration"

4. **Admin Dashboard**
   - "Real-time monitoring of all transactions"
   - "Statistics: total, fraud count, percentage"
   - "Color-coded: Red for fraud, Green for safe"

5. **Technology Stack**
   - "Next.js for modern React framework"
   - "Firebase Realtime Database for instant updates"
   - "Tailwind CSS for beautiful UI"
   - "TypeScript for type safety"

---

## Tips for Success ✅

- Test everything before presentation
- Have backup screenshots ready
- Prepare 2-3 example transactions
- Know the fraud detection rules
- Practice switching between user and admin
- Keep browser console open to show real-time updates

Good luck with your presentation! 🎓
