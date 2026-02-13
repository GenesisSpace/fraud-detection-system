# Firebase Setup Checklist ✅

## Part 1: Create Project
- [ ] Go to https://console.firebase.google.com/
- [ ] Click "Add project" or "Create a project"
- [ ] Enter project name (e.g., "fraud-detection-system")
- [ ] Click "Continue"
- [ ] Disable Google Analytics (or keep it if you want)
- [ ] Click "Create project"
- [ ] Wait for project creation
- [ ] Click "Continue" when ready

## Part 2: Enable Realtime Database
- [ ] In left sidebar, find "Build" section
- [ ] Click "Realtime Database"
- [ ] Click "Create Database" button
- [ ] Choose location (closest to you or "United States")
- [ ] Select "Start in TEST MODE" (IMPORTANT!)
- [ ] Click "Enable"
- [ ] Wait for database creation

## Part 3: Get Configuration
- [ ] Click the gear icon (⚙️) next to "Project Overview"
- [ ] Click "Project settings"
- [ ] Scroll down to "Your apps" section
- [ ] Click the "</>" (web) icon
- [ ] Enter app nickname (e.g., "fraud-detection-web")
- [ ] DO NOT check "Firebase Hosting"
- [ ] Click "Register app"
- [ ] COPY the entire firebaseConfig object

## Part 4: Update Your Code
- [ ] Open `lib/firebase.ts` in your code editor
- [ ] Replace the existing config with your copied config
- [ ] Make sure you replaced ALL values:
  - [ ] apiKey
  - [ ] authDomain
  - [ ] databaseURL (MOST IMPORTANT!)
  - [ ] projectId
  - [ ] storageBucket
  - [ ] messagingSenderId
  - [ ] appId
- [ ] Save the file

## Part 5: Verify Setup
- [ ] Run `npm install` in terminal
- [ ] Run `npm run dev` in terminal
- [ ] Open http://localhost:3000
- [ ] Login as user (user@demo.com / user123)
- [ ] Submit a test transaction
- [ ] Go to Firebase Console > Realtime Database
- [ ] Check if "transactions" node appears
- [ ] If yes, ✅ SUCCESS!

---

## Your Firebase Config Should Look Like This:

```typescript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project-12345.firebaseapp.com",
  databaseURL: "https://your-project-12345-default-rtdb.firebaseio.com",
  projectId: "your-project-12345",
  storageBucket: "your-project-12345.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

⚠️ **IMPORTANT**: The `databaseURL` must end with `-default-rtdb.firebaseio.com`

---

## Common Mistakes to Avoid ❌

1. ❌ Starting database in "LOCKED MODE" instead of "TEST MODE"
2. ❌ Not copying the complete config
3. ❌ Missing the databaseURL field
4. ❌ Wrong databaseURL format
5. ❌ Not saving the file after updating config

---

## Testing Checklist 🧪

After setup, test these:
- [ ] User can login
- [ ] User can submit transaction
- [ ] Transaction appears in Firebase Console
- [ ] Admin can login
- [ ] Admin dashboard shows statistics
- [ ] Admin can see transactions in table
- [ ] Real-time updates work (submit as user, see in admin)

---

## Quick Troubleshooting 🔧

**Problem**: "Firebase: Error (auth/api-key-not-valid)"
- **Fix**: Check your apiKey in firebase.ts

**Problem**: "PERMISSION_DENIED"
- **Fix**: Set database rules to test mode

**Problem**: Transactions not showing
- **Fix**: Check databaseURL is correct and includes "default-rtdb"

**Problem**: "Module not found"
- **Fix**: Run `npm install`

---

## Database Rules (Copy-Paste)

In Firebase Console > Realtime Database > Rules tab:

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

Click "Publish" after pasting.

⚠️ **WARNING**: These rules allow anyone to read/write. 
Only use for DEMO/TESTING! Never in production!

---

## Need Help?

1. Check browser console (F12) for errors
2. Check Firebase Console for database activity
3. Verify all config values are correct
4. Make sure you're using test mode
5. Try creating a new Firebase project

---

Good luck! 🚀
