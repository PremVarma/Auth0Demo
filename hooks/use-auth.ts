'use client';

import { useAuth0 } from '@auth0/auth0-react';
import { useCallback, useState, useEffect, useRef } from 'react';
import { jwtDecode } from 'jwt-decode';

interface DecodedToken {
  exp: number;
  iat?: number;
  sub?: string;
  email?: string;
  phone_number?: string;
  given_name?: string;
  family_name?: string;
  name?: string;
  picture?: string;
  [key: string]: any;
}

export const useAuth = () => {
  const {
    user,
    isAuthenticated: auth0IsAuthenticated,
    logout,
    getAccessTokenSilently,
    getIdTokenClaims,
    isLoading,
    loginWithRedirect,
  } = useAuth0();

  const [accessToken, setAccessToken] = useState<string | undefined>();
  const [decodedToken, setDecodedToken] = useState<DecodedToken | null>(null);
  const isFetchingToken = useRef(false);

  const isTokenValid = (token: string | undefined): boolean => {
    if (!token) return false;
    try {
      const decoded: DecodedToken = jwtDecode(token);
      const currentTime = Date.now() / 1000;
      return decoded.exp > currentTime;
    } catch (error) {
      console.error('Error decoding token:', error);
      return false;
    }
  };

  const loginWithEmail = useCallback(() => {
    loginWithRedirect({
      authorizationParams: {
        connection: 'email',
        redirect_uri: typeof window !== 'undefined' ? window.location.origin : undefined,
      },
    });
  }, [loginWithRedirect]);

  const loginWithSMS = useCallback(() => {
    loginWithRedirect({
      authorizationParams: {
        connection: 'sms',
        redirect_uri: typeof window !== 'undefined' ? window.location.origin : undefined,
      },
    });
  }, [loginWithRedirect]);

  const handleLogout = useCallback(() => {
    setAccessToken(undefined);
    setDecodedToken(null);
    logout({
      logoutParams: {
        returnTo: typeof window !== 'undefined' ? window.location.origin : undefined,
      },
    });
  }, [logout]);

  useEffect(() => {
    const fetchToken = async () => {
      console.log('Fetching access token...',auth0IsAuthenticated, isFetchingToken.current, accessToken);
      if (!auth0IsAuthenticated || isFetchingToken.current || accessToken) {
        return;
      }

      isFetchingToken.current = true;

      try {
        const token = await getAccessTokenSilently();
        console.log("Token fetched",token);
        const idToken = await getIdTokenClaims();
        console.log('Access token fetched',idToken);
        setAccessToken(token);
          setDecodedToken(idToken as DecodedToken);
      
      } catch (error) {
        console.error('Error getting access token:', error);
      } finally {
        isFetchingToken.current = false;
      }
    };

    fetchToken();
  }, [auth0IsAuthenticated, accessToken, getAccessTokenSilently, getIdTokenClaims]);

  const getAccessToken = useCallback(async () => {
    if (!auth0IsAuthenticated) return null;

    if (accessToken && isTokenValid(accessToken)) {
      return accessToken;
    }

    try {
      const token = await getAccessTokenSilently();
      const idToken = await getIdTokenClaims();

      setAccessToken(token);
        console.log('New access token fetched',token);

      if (token) {
        const decoded: DecodedToken = jwtDecode(token);
        setDecodedToken({
          ...decoded,
          ...idToken,
        });
      }

      return token;
    } catch (error) {
      console.error('Error getting access token:', error);
      return null;
    }
  }, [auth0IsAuthenticated, accessToken, getAccessTokenSilently, getIdTokenClaims]);

  return {
    user,
    isAuthenticated: auth0IsAuthenticated,
    isLoading,
    accessToken,
    decodedToken,
    loginWithEmail,
    loginWithSMS,
    logout: handleLogout,
    getAccessToken,
    isTokenValid: (token: string | undefined) => isTokenValid(token),
  };
};
