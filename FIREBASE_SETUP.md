# Firebase Hosting Setup Guide

## Prerequisites
1. Firebase CLI installed: `npm install -g firebase-tools`
2. Google/Firebase account
3. Firebase project created at https://console.firebase.google.com

## Setup Steps

### 1. Login to Firebase
```powershell
powershell -ExecutionPolicy Bypass -Command "firebase login"
```

### 2. Update Firebase Project ID
Edit `.firebaserc` and replace `your-firebase-project-id` with your actual Firebase project ID:
```json
{
  "projects": {
    "default": "your-actual-project-id"
  }
}
```

### 3. Build the Application
```powershell
powershell -ExecutionPolicy Bypass -Command "npm run build"
```

This creates optimized production files in the `dist` folder.

### 4. Deploy to Firebase
```powershell
powershell -ExecutionPolicy Bypass -Command "firebase deploy"
```

Or use the combined script:
```powershell
powershell -ExecutionPolicy Bypass -Command "npm run deploy"
```

## Configuration Files Created

### `firebase.json`
- Configures Firebase Hosting
- Sets `dist` as the public directory
- Enables SPA routing (all routes → index.html)

### `.firebaserc`
- Stores your Firebase project ID
- **Update this with your project ID before deploying**

## Firebase Console
- Create project: https://console.firebase.google.com
- View deployed site: https://your-project-id.web.app
- Monitor hosting: Firebase Console → Hosting section

## Build Output
The `dist` folder contains:
- Optimized JavaScript bundles
- Minified CSS
- Static assets
- index.html

## Deployment Commands

| Command | Description |
|---------|-------------|
| `npm run build` | Build production bundle |
| `npm run deploy` | Build and deploy to Firebase |
| `firebase deploy` | Deploy existing build |
| `firebase deploy --only hosting` | Deploy only hosting |

## Next Steps After Deployment
1. Configure custom domain (optional)
2. Enable Firebase Authentication (for login/signup)
3. Set up Firestore for data persistence
4. Configure security rules
