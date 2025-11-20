# Correct Google OAuth Setup for BioWe

## 🔍 **CORRECTED Setup Based on Your Dashboard Info:**

### Step 1: Google Cloud Console Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create/select your project
3. Enable "Google Identity API"
4. Go to "Credentials" → "Create Credentials" → "OAuth 2.0 Client ID"
5. Choose "Web application"
6. **Authorized JavaScript origins:**
   - `http://localhost:9002` (your local port)
   - `https://biowe-v0-3.vercel.app` (your Vercel domain)
7. **Authorized redirect URIs:** 
   - `https://api.instantdb.com/runtime/oauth/callback` ⚠️ **CORRECT URL**
8. Copy your Client ID and Client Secret

### Step 2: InstantDB Dashboard Setup
1. Go to [InstantDB Dashboard](https://instantdb.com/dash)
2. Select your BioWe app
3. Settings → Authentication
4. Enable "Google" provider
5. Enter your Google credentials:
   - Client ID: (from Google Console)
   - Client Secret: (from Google Console)
6. Save

### Step 3: Code Implementation (CORRECT METHOD)
```javascript
// Create the authorization URL:
const url = db.auth.createAuthorizationURL({
  clientName: "google-web",
  redirectURL: window.location.href,
});

// Create a link with the url
<a href={url}>Log in with Google</a>
```

## 🚀 **This Approach is Even Simpler!**

**Compared to your custom system:**
- **Your system**: JWT tokens, bcrypt, API routes, middleware (500+ lines)
- **InstantDB OAuth**: One function call, one link (5 lines)

## 📋 **What This Proves:**

1. **InstantDB OAuth uses `createAuthorizationURL()`** - Not `signInWithOAuth()`
2. **Redirect URI is different**: `runtime/oauth/callback` not `oauth/google/callback`
3. **Client name is `google-web`** - Not just `'google'`

## 🔥 **Still Much Better Than Your Custom System:**

Even with this OAuth setup, you're going from:
- **15+ custom files** → **1 InstantDB function**
- **500+ lines of auth code** → **5 lines of OAuth code**
- **Custom JWT/bcrypt** → **Built-in OAuth**

The key point remains: **InstantDB's auth is infinitely simpler than your custom implementation!**

## 🎯 **Test the OAuth Once Set Up:**

Once you configure both Google Console and InstantDB dashboard, just add this to any page:
```javascript
const { user } = db.useAuth();

if (!user) {
  const url = db.auth.createAuthorizationURL({
    clientName: "google-web", 
    redirectURL: window.location.href,
  });
  return <a href={url}>Sign in with Google</a>;
}

return <div>Welcome {user.email}!</div>;
```

**This will completely replace your entire custom auth system!**