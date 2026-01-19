'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

declare global {
  interface Window {
    google?: {
      accounts: {
        id: {
          initialize: (config: {
            client_id: string;
            callback: (response: { credential: string }) => void;
            auto_select?: boolean;
          }) => void;
          prompt: () => void;
          renderButton: (element: HTMLElement, options: any) => void;
        };
      };
    };
  }
}

export function GoogleSignIn() {
  const router = useRouter();

  useEffect(() => {
    // Load the Google Identity Services API script
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    document.body.appendChild(script);

    // Initialize Google Sign-In when the script loads
    script.onload = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: '620134045748-nmma6dputmh7tk3h4opdilpn4eh8i4hh.apps.googleusercontent.com',
          callback: handleCredentialResponse,
        });

        // Render the sign-in button
        const buttonElement = document.getElementById('google-signin-button');
        if (buttonElement) {
          window.google.accounts.id.renderButton(
            buttonElement,
            {
              theme: 'outline',
              size: 'large',
              type: 'standard',
              text: 'signin_with',
              shape: 'rectangular',
            }
          );
          buttonElement.style.display = 'block';
        }
      }
    };

    return () => {
      // Clean up
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  const handleCredentialResponse = async (response: { credential: string }) => {
    try {
      // Send the credential to your backend for verification
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ credential: response.credential }),
      });

      if (res.ok) {
  // Redirect to the home page after successful sign-in
  window.location.href = '/';
} else {
  console.error('Authentication failed');
}
    } catch (error) {
      console.error('Error during authentication:', error);
    }
  };

  return (
    <div id="google-signin-button" className="flex justify-center"></div>
  );
}
