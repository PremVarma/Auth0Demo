'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Lock, Smartphone, Mail as MailIcon } from 'lucide-react';

export default function Home() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.push('/profile');
    } else {
      router.push('/login');
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50">
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            <Shield className="h-4 w-4" />
            Secure Authentication
          </div>

          <h1 className="mb-6 bg-gradient-to-r from-blue-600 to-slate-800 bg-clip-text text-5xl font-bold tracking-tight text-transparent md:text-7xl">
            Auth0 Universal Login
          </h1>

          <p className="mx-auto mb-12 max-w-2xl text-lg text-slate-600 md:text-xl">
            Experience seamless authentication with email and SMS connections. Secure, fast, and
            built for the modern web.
          </p>

          <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              onClick={handleGetStarted}
              size="lg"
              className="h-14 bg-blue-600 px-8 text-lg font-semibold transition-all hover:bg-blue-700 hover:shadow-xl"
            >
              {isAuthenticated ? 'View Profile' : 'Get Started'}
            </Button>

            {isAuthenticated && user && (
              <div className="rounded-lg bg-green-50 px-6 py-3 text-sm font-medium text-green-700">
                Welcome back, {user.name || user.email}!
              </div>
            )}
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-0 shadow-lg transition-all hover:shadow-xl">
              <CardHeader>
                <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100">
                  <Lock className="h-7 w-7 text-blue-600" />
                </div>
                <CardTitle className="text-xl">Secure by Default</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  Industry-standard security with Auth0, protecting your authentication flow with
                  advanced encryption and monitoring.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg transition-all hover:shadow-xl">
              <CardHeader>
                <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-green-100">
                  <MailIcon className="h-7 w-7 text-green-600" />
                </div>
                <CardTitle className="text-xl">Email Login</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  Sign in with your email address. Simple, familiar, and works everywhere you need
                  it.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg transition-all hover:shadow-xl">
              <CardHeader>
                <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-orange-100">
                  <Smartphone className="h-7 w-7 text-orange-600" />
                </div>
                <CardTitle className="text-xl">SMS Authentication</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  Fast and secure phone-based authentication. Get instant access with your mobile
                  number.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white shadow-2xl">
            <h2 className="mb-4 text-2xl font-bold">Features Included</h2>
            <div className="grid gap-4 text-left md:grid-cols-2">
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-green-400"></div>
                <div>
                  <p className="font-semibold">Token Validation</p>
                  <p className="text-sm text-slate-300">Automatic JWT verification and refresh</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-green-400"></div>
                <div>
                  <p className="font-semibold">Profile Management</p>
                  <p className="text-sm text-slate-300">View and manage user information</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-green-400"></div>
                <div>
                  <p className="font-semibold">Decoded Token View</p>
                  <p className="text-sm text-slate-300">Inspect JWT claims and metadata</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-green-400"></div>
                <div>
                  <p className="font-semibold">Multiple Auth Methods</p>
                  <p className="text-sm text-slate-300">Email and SMS connections</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
