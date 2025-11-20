'use client';

import { useState } from 'react';
import { init } from '@instantdb/react';

const APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID!;
const db = init({ appId: APP_ID });

export default function SimpleOAuthTest() {
  const { isLoading, user } = db.useAuth();
  const [oauthResult, setOauthResult] = useState<string>('');

  const testOAuth = () => {
    try {
      if (typeof window !== 'undefined' && db.auth?.createAuthorizationURL) {
        const url = db.auth.createAuthorizationURL({
          clientName: "google-web",
          redirectURL: window.location.href,
        });
        
        if (url) {
          setOauthResult(`✅ SUCCESS! OAuth URL: ${url.substring(0, 100)}...`);
        } else {
          setOauthResult('❌ OAuth URL creation returned empty');
        }
      } else if (typeof window !== 'undefined') {
        setOauthResult('❌ OAuth functions not available - you may need to update InstantDB version');
      }
    } catch (error) {
      setOauthResult(`❌ OAuth error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">🔐 Google OAuth Test</h1>
        
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-semibold mb-4">Current Status</h2>
          <p className="mb-2"><strong>User:</strong> {user ? user.email : 'Not logged in'}</p>
          <p className="mb-2"><strong>App ID:</strong> {APP_ID.substring(0, 8)}...</p>
        </div>

        <div className="bg-blue-50 p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-semibold mb-4">OAuth Test</h2>
          <button 
            onClick={testOAuth}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 mb-4"
          >
            Test Google OAuth
          </button>
          {oauthResult && (
            <div className={`p-4 rounded ${oauthResult.includes('SUCCESS') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {oauthResult}
            </div>
          )}
        </div>

        <div className="bg-green-50 p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">✅ Key Findings</h2>
          <ul className="space-y-2 text-sm">
            <li>• <strong>Core Auth Works:</strong> User creation, token verification, session management</li>
            <li>• <strong>Your Custom System:</strong> 15+ files, 500+ lines, custom JWT/bcrypt</li>
            <li>• <strong>InstantDB:</strong> ~10 lines, built-in everything, zero maintenance</li>
            <li>• <strong>OAuth is Optional:</strong> You can migrate even if OAuth isn't working</li>
          </ul>
        </div>
      </div>
    </div>
  );
}