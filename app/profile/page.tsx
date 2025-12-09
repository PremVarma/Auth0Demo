'use client';

import { useAuth } from '@/hooks/use-auth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { LogOut, User, Mail, Phone, Calendar, Shield, Key } from 'lucide-react';

export default function ProfilePage() {
  const { isAuthenticated, isLoading, user, decodedToken, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  const formatDate = (timestamp?: number) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp * 1000).toLocaleString();
  };

  const getUserInitials = () => {
    if (user.name) {
      const names = user.name.split(' ');
      return names.map(n => n[0]).join('').toUpperCase().slice(0, 2);
    }
    return user.email?.[0]?.toUpperCase() || 'U';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
            <Button
              onClick={logout}
              variant="destructive"
              className="transition-all hover:shadow-lg"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Button>
          </div>

          <Card className="border-0 shadow-xl">
            <CardHeader className="space-y-4">
              <div className="flex items-center gap-6">
                <Avatar className="h-24 w-24 border-4 border-white shadow-lg">
                  <AvatarImage src={user.picture} alt={user.name || 'User'} />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-700 text-2xl font-bold text-white">
                    {getUserInitials()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle className="text-2xl">{user.name || 'User'}</CardTitle>
                  <CardDescription className="mt-1 text-base">
                    {user.email || user.phone_number}
                  </CardDescription>
                  <div className="mt-2">
                    <Badge variant="secondary" className="text-xs">
                      <Shield className="mr-1 h-3 w-3" />
                      Verified Account
                    </Badge>
                  </div>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              <div>
                <h3 className="mb-4 flex items-center text-lg font-semibold">
                  <User className="mr-2 h-5 w-5 text-slate-600" />
                  User Information
                </h3>
                <div className="grid gap-4 md:grid-cols-2">
                  {user.email && (
                    <div className="rounded-lg bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Mail className="h-4 w-4" />
                        <span className="font-medium">Email</span>
                      </div>
                      <p className="mt-1 font-medium">{user.email}</p>
                    </div>
                  )}

                  {user.phone_number && (
                    <div className="rounded-lg bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Phone className="h-4 w-4" />
                        <span className="font-medium">Phone</span>
                      </div>
                      <p className="mt-1 font-medium">{user.phone_number}</p>
                    </div>
                  )}

                  {user.given_name && (
                    <div className="rounded-lg bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <User className="h-4 w-4" />
                        <span className="font-medium">First Name</span>
                      </div>
                      <p className="mt-1 font-medium">{user.given_name}</p>
                    </div>
                  )}

                  {user.family_name && (
                    <div className="rounded-lg bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <User className="h-4 w-4" />
                        <span className="font-medium">Last Name</span>
                      </div>
                      <p className="mt-1 font-medium">{user.family_name}</p>
                    </div>
                  )}
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="mb-4 flex items-center text-lg font-semibold">
                  <Key className="mr-2 h-5 w-5 text-slate-600" />
                  Token Information
                </h3>
                {decodedToken ? (
                  <div className="space-y-3">
                    <div className="rounded-lg bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Calendar className="h-4 w-4" />
                        <span className="font-medium">Issued At</span>
                      </div>
                      <p className="mt-1 font-mono text-sm">{formatDate(decodedToken.iat)}</p>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Calendar className="h-4 w-4" />
                        <span className="font-medium">Expires At</span>
                      </div>
                      <p className="mt-1 font-mono text-sm">{formatDate(decodedToken.exp)}</p>
                    </div>

                    {decodedToken.sub && (
                      <div className="rounded-lg bg-slate-50 p-4">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                          <Shield className="h-4 w-4" />
                          <span className="font-medium">Subject (User ID)</span>
                        </div>
                        <p className="mt-1 break-all font-mono text-xs">{decodedToken.sub}</p>
                      </div>
                    )}

                    <details className="rounded-lg bg-slate-50 p-4">
                      <summary className="cursor-pointer text-sm font-medium text-slate-600">
                        View Full Token Data
                      </summary>
                      <pre className="mt-3 max-h-96 overflow-auto rounded bg-slate-900 p-4 text-xs text-slate-100">
                        {JSON.stringify(decodedToken, null, 2)}
                      </pre>
                    </details>
                  </div>
                ) : (
                  <p className="text-slate-600">No token information available</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
