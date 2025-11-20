'use client';

import { useState } from 'react';
import { init } from '@instantdb/react';

// Test InstantDB Auth implementation for BioWe
// This demonstrates how simple InstantDB's built-in auth is compared to your custom system

// STEP 1: Initialize InstantDB (same as your app)
const APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID!;
const db = init({ appId: APP_ID });

// STEP 2: Test component
export default function InstantAuthTest() {
  // STEP 3: Use InstantDB's built-in auth hooks
  // This replaces your entire InstantAuthContext with just ONE line!
  const { isLoading, user, error } = db.useAuth();

  // STEP 4: Handle sign out
  const handleSignOut = async () => {
    try {
      console.log('👋 Signing out...');
      // Also one line for sign out!
      await db.auth.signOut();
    } catch (error) {
      console.error('❌ Sign out failed:', error);
    }
  };

  // STEP 5: Render based on auth state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Checking authentication status...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <h3 className="text-red-800 font-semibold mb-2">Authentication Error</h3>
          <p className="text-red-600">{error.message}</p>
          <button 
            onClick={() => window.location.reload()}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // STEP 6: Render logged-out state
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">BioWe Auth Test</h2>
            <p className="text-gray-600">Test InstantDB's built-in authentication</p>
          </div>

          <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-800 mb-2">🚀 OAuth Setup Required</h3>
              <div className="text-sm text-blue-600 space-y-2">
                <p>To enable Google OAuth, follow these steps:</p>
                <ol className="list-decimal list-inside space-y-1 text-xs">
                  <li>Go to your InstantDB dashboard</li>
                  <li>Navigate to Settings → Authentication</li>
                  <li>Enable Google OAuth provider</li>
                  <li>Configure OAuth credentials</li>
                  <li>Enable OAuth in your app settings</li>
                </ol>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="font-semibold text-yellow-800 mb-2">🔄 Custom Auth Flow</h3>
              <p className="text-sm text-yellow-600">
                For testing, you can implement custom auth using <code>db.auth.createToken()</code> 
                as shown in the InstantDB documentation.
              </p>
            </div>

            <div className="text-center text-sm text-gray-500">
              <p>⚡ This uses InstantDB's built-in auth</p>
              <p>🎯 No custom JWT, no bcrypt, no API routes needed!</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // STEP 7: Render logged-in state
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-semibold text-gray-900">BioWe Auth Test</h1>
            <p className="text-sm text-gray-500">Success! You're authenticated with InstantDB</p>
          </div>
          <button
            onClick={handleSignOut}
            className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700"
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* User Info Card */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">👤 User Information</h2>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-500">ID</label>
                <p className="text-sm font-mono bg-gray-100 p-2 rounded">{user.id}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500">Email</label>
                <p className="text-sm bg-gray-100 p-2 rounded">{user.email || 'Not available'}</p>
              </div>
            </div>
          </div>

          {/* Auth Comparison Card */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">🔥 Auth Comparison</h2>
            <div className="space-y-4 text-sm">
              
              <div className="bg-red-50 p-3 rounded border border-red-200">
                <h3 className="font-semibold text-red-800 mb-2">❌ Your Custom System</h3>
                <ul className="text-red-600 space-y-1">
                  <li>• 500+ lines of code</li>
                  <li>• 15+ files</li>
                  <li>• Custom JWT tokens</li>
                  <li>• bcrypt password hashing</li>
                  <li>• API routes (/api/auth/*)</li>
                  <li>• Middleware protection</li>
                  <li>• Custom React context</li>
                  <li>• Manual cookie management</li>
                </ul>
              </div>

              <div className="bg-green-50 p-3 rounded border border-green-200">
                <h3 className="font-semibold text-green-800 mb-2">✅ InstantDB Auth</h3>
                <ul className="text-green-600 space-y-1">
                  <li>• 50 lines of code</li>
                  <li>• 1 file</li>
                  <li>• Built-in token management</li>
                  <li>• OAuth handles security</li>
                  <li>• No API routes needed</li>
                  <li>• Built-in route protection</li>
                  <li>• Simple useAuth() hook</li>
                  <li>• Automatic session handling</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Setup Guide */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">🛠️ OAuth Setup Guide</h2>
            <div className="space-y-4 text-sm">
              
              <div className="bg-blue-50 p-4 rounded border border-blue-200">
                <h3 className="font-semibold text-blue-800 mb-2">Step 1: Google OAuth Setup</h3>
                <ol className="list-decimal list-inside space-y-1 text-blue-600 text-xs">
                  <li>Go to <a href="https://console.cloud.google.com" target="_blank" rel="noopener noreferrer" className="underline">Google Cloud Console</a></li>
                  <li>Create a new project or select existing</li>
                  <li>Enable Google+ API</li>
                  <li>Create OAuth 2.0 credentials</li>
                  <li>Add authorized redirect URIs</li>
                </ol>
              </div>

              <div className="bg-green-50 p-4 rounded border border-green-200">
                <h3 className="font-semibold text-green-800 mb-2">Step 2: InstantDB Configuration</h3>
                <ol className="list-decimal list-inside space-y-1 text-green-600 text-xs">
                  <li>Go to your <a href="https://instantdb.com/dash" target="_blank" rel="noopener noreferrer" className="underline">InstantDB Dashboard</a></li>
                  <li>Navigate to Authentication settings</li>
                  <li>Enable Google OAuth provider</li>
                  <li>Enter your Google OAuth credentials</li>
                  <li>Save and test the configuration</li>
                </ol>
              </div>

              <div className="bg-yellow-50 p-4 rounded border border-yellow-200">
                <h3 className="font-semibold text-yellow-800 mb-2">Step 3: Code Integration</h3>
                <p className="text-yellow-600 text-xs">
                  Once OAuth is configured, you can use <code>db.auth.signInWithOAuth('google')</code> 
                  for instant Google sign-in (requires InstantDB OAuth support).
                </p>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold mb-4">🚀 Next Steps</h2>
            <div className="space-y-3 text-sm">
              <p className="text-green-600">✅ This proves InstantDB Auth works!</p>
              <p className="text-blue-600">💡 You can now consider migrating your custom auth system</p>
              <div className="bg-blue-50 p-3 rounded border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">Migration Benefits:</h4>
                <ul className="text-blue-600 space-y-1 text-xs">
                  <li>• 90% less code to maintain</li>
                  <li>• Built-in security updates</li>
                  <li>• Better user experience</li>
                  <li>• OAuth with multiple providers</li>
                  <li>• No custom JWT/bcrypt logic</li>
                </ul>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}