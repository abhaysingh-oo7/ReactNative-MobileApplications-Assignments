import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { supabase, supabaseConfigError } from '../../utils/supabase';
import { useCart } from '../context/CartContext';

type ProfileData = {
  fullName: string;
  email: string;
  initials: string;
  createdAt: string;
};

type ScreenError = {
  type: 'config' | 'auth' | 'network';
  message: string;
};

function getInitials(name: string, email: string): string {
  const source = name.trim() || email.trim();
  if (!source) return 'CS';

  const parts = source.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

function formatCreatedAt(rawDate?: string): string {
  if (!rawDate) return 'Unavailable';
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return 'Unavailable';
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function ProfileScreen() {
  const router = useRouter();
  const { clearCart } = useCart();

  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<ScreenError | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  const handleRetry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  // Re-check session whenever this screen gains focus (Back / deep link)
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      async function loadProfile() {
        setLoading(true);
        setError(null);
        setSignOutError(null);

        if (supabaseConfigError || !supabase) {
          if (isActive) {
            setProfile(null);
            setError({
              type: 'config',
              message:
                supabaseConfigError ??
                'Authentication client is not configured.',
            });
            setLoading(false);
          }
          return;
        }

        try {
          const { data: sessionData, error: sessionError } =
            await supabase.auth.getSession();

          if (!isActive) return;

          if (sessionError) {
            setProfile(null);
            setError({
              type: 'auth',
              message:
                'Your session could not be verified. Please sign in again.',
            });
            setLoading(false);
            return;
          }

          if (!sessionData.session) {
            setProfile(null);
            router.replace('/signup' as any);
            return;
          }

          const { data: userData, error: userError } =
            await supabase.auth.getUser();

          if (!isActive) return;

          if (userError || !userData.user) {
            setProfile(null);
            const isNetwork =
              userError?.message?.toLowerCase().includes('network') ||
              userError?.message?.toLowerCase().includes('fetch');

            setError({
              type: isNetwork ? 'network' : 'auth',
              message: isNetwork
                ? 'Unable to reach the server. Check your internet connection and retry.'
                : 'Your session has expired or is invalid. Please sign in again.',
            });
            setLoading(false);
            return;
          }

          const user = userData.user;
          const rawFullName =
            typeof user.user_metadata?.full_name === 'string'
              ? user.user_metadata.full_name.trim()
              : '';
          const email = user.email ?? 'No email available';
          const displayName = rawFullName || 'CampusStore Student';

          setProfile({
            fullName: displayName,
            email,
            initials: getInitials(rawFullName, email),
            createdAt: formatCreatedAt(user.created_at),
          });
          setLoading(false);
        } catch {
          if (!isActive) return;
          setProfile(null);
          setError({
            type: 'network',
            message:
              'Network error while loading your profile. Check your connection and try again.',
          });
          setLoading(false);
        }
      }

      loadProfile();

      return () => {
        isActive = false;
      };
    }, [router, attempt])
  );

  const handleSignOut = async () => {
    if (signingOut) return;

    if (!supabase) {
      setSignOutError('Authentication client is unavailable.');
      return;
    }

    setSigningOut(true);
    setSignOutError(null);

    try {
      const { error: signOutErr } = await supabase.auth.signOut({
        scope: 'local',
      });

      if (signOutErr) {
        setSignOutError(signOutErr.message);
        return;
      }

      // Clear both profile state and in-memory cart to isolate accounts
      setProfile(null);
      clearCart();
      router.replace('/signup' as any);
    } catch {
      setSignOutError('Unable to sign out right now. Please try again.');
    } finally {
      setSigningOut(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centeredBox}>
          <ActivityIndicator size="large" color="#1D4ED8" />
          <Text style={styles.stateText}>Verifying your session...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error || !profile) {
    const isAuthError = error?.type === 'auth';
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centeredBox}>
          <Text style={styles.errorTitle}>
            {isAuthError ? 'Session Invalid' : 'Unable to Load Profile'}
          </Text>
          <Text style={styles.errorBody}>
            {error?.message ?? 'Could not load your account details.'}
          </Text>

          <View style={styles.errorActions}>
            {isAuthError ? (
              <Pressable
                style={styles.primaryBtn}
                onPress={() => router.replace('/signup' as any)}
                accessibilityRole="button"
                accessibilityLabel="Go to sign in screen"
              >
                <Text style={styles.primaryBtnText}>Sign In</Text>
              </Pressable>
            ) : (
              <Pressable
                style={styles.primaryBtn}
                onPress={handleRetry}
                accessibilityRole="button"
                accessibilityLabel="Retry loading profile"
              >
                <Text style={styles.primaryBtnText}>Retry</Text>
              </Pressable>
            )}

            <Pressable
              style={styles.secondaryBtn}
              onPress={() => router.replace('/' as any)}
              accessibilityRole="button"
              accessibilityLabel="Back to home catalogue"
            >
              <Text style={styles.secondaryBtnText}>Back to Home</Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.avatarCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{profile.initials}</Text>
          </View>
          <Text style={styles.name}>{profile.fullName}</Text>
          <Text style={styles.email}>{profile.email}</Text>
        </View>

        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Full Name</Text>
            <Text style={styles.detailValue}>{profile.fullName}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Email</Text>
            <Text style={styles.detailValue}>{profile.email}</Text>
          </View>
          <View style={[styles.detailRow, styles.lastDetailRow]}>
            <Text style={styles.detailLabel}>Member Since</Text>
            <Text style={styles.detailValue}>{profile.createdAt}</Text>
          </View>
        </View>

        <Text style={styles.note}>
          Note: Profile metadata is used for display only, never for
          authorization. Session persistence uses AsyncStorage (classroom setup
          only — not a complete production security solution) and is separate
          from the in-memory shopping cart.
        </Text>

        {signOutError && (
          <View
            style={styles.signOutErrorBox}
            accessibilityRole="alert"
            accessibilityLiveRegion="polite"
          >
            <Text style={styles.signOutErrorText}>{signOutError}</Text>
          </View>
        )}

        <View style={styles.actions}>
          <Pressable
            style={styles.primaryBtn}
            onPress={() => router.replace('/' as any)}
            disabled={signingOut}
            accessibilityRole="button"
            accessibilityLabel="Return to home catalogue"
          >
            <Text style={styles.primaryBtnText}>Back to Home</Text>
          </Pressable>

          <Pressable
            style={[
              styles.signOutBtn,
              signingOut && styles.signOutBtnDisabled,
            ]}
            onPress={handleSignOut}
            disabled={signingOut}
            accessibilityRole="button"
            accessibilityState={{ disabled: signingOut, busy: signingOut }}
            accessibilityLabel="Sign out of CampusStore"
          >
            {signingOut ? (
              <ActivityIndicator color="#B91C1C" />
            ) : (
              <Text style={styles.signOutBtnText}>Sign Out</Text>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  scrollContent: {
    padding: 20,
  },
  centeredBox: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  stateText: {
    marginTop: 10,
    fontSize: 14,
    color: '#475569',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#B91C1C',
    marginBottom: 6,
  },
  errorBody: {
    fontSize: 14,
    color: '#991B1B',
    textAlign: 'center',
    marginBottom: 20,
  },
  errorActions: {
    flexDirection: 'row',
    gap: 12,
  },
  avatarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
  },
  avatarCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatarText: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1D4ED8',
  },
  name: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  email: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  lastDetailRow: {
    borderBottomWidth: 0,
  },
  detailLabel: {
    fontSize: 14,
    color: '#64748B',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
    maxWidth: '60%',
    textAlign: 'right',
  },
  note: {
    fontSize: 12,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 18,
  },
  signOutErrorBox: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },
  signOutErrorText: {
    color: '#B91C1C',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  actions: {
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: '#1D4ED8',
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  secondaryBtn: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  secondaryBtnText: {
    color: '#0F172A',
    fontSize: 14,
    fontWeight: '700',
  },
  signOutBtn: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#FECACA',
    paddingVertical: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  signOutBtnDisabled: {
    opacity: 0.7,
  },
  signOutBtnText: {
    color: '#B91C1C',
    fontSize: 14,
    fontWeight: '700',
  },
});