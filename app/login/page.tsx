'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, X } from 'lucide-react';

export default function LoginPage() {
  const { isAuthenticated, isLoading, loginWithEmail, loginWithSMS } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      router.push('/profile');
    }
  }, [isAuthenticated, isLoading, router]);

  const handleCancel = () => {
    router.push('/');
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCancel}
            className="rounded-full hover:bg-slate-200"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="mx-auto mt-16 max-w-md">
          <Card className="border-0 shadow-xl">
            <CardHeader className="space-y-3 text-center">
              <CardTitle className="text-3xl font-bold tracking-tight">Welcome Back</CardTitle>
              <CardDescription className="text-base">
                Choose your preferred sign-in method
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 px-6 pb-8">
              <Button
                onClick={loginWithEmail}
                className="group h-14 w-full bg-blue-600 text-base font-semibold transition-all hover:bg-blue-700 hover:shadow-lg"
              >
                <Mail className="mr-3 h-5 w-5 transition-transform group-hover:scale-110" />
                Sign In with Email
              </Button>

              <Button
                onClick={loginWithSMS}
                className="group h-14 w-full bg-green-600 text-base font-semibold transition-all hover:bg-green-700 hover:shadow-lg"
              >
                <Phone className="mr-3 h-5 w-5 transition-transform group-hover:scale-110" />
                Sign In with Phone (SMS)
              </Button>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-white px-4 text-slate-500">
                    Secure authentication powered by Auth0
                  </span>
                </div>
              </div>

              <p className="text-center text-xs text-slate-500">
                By continuing, you agree to our Terms of Service and Privacy Policy
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
