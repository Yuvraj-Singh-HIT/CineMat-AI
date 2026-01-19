'use client';

import { GoogleSignIn } from "@/components/google-signin";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-amber-100 to-amber-200 flex items-center justify-center">
      <div className="bg-white/70 backdrop-blur-xl border border-amber-200/60 rounded-3xl p-8 shadow-2xl max-w-md w-full text-center">
        <h1 className="text-3xl font-bold text-amber-900 mb-6">Sign In to CineMat AI</h1>
        <p className="text-amber-700 mb-8">Access your cinematic storytelling tools</p>
        <GoogleSignIn />
      </div>
    </div>
  );
}