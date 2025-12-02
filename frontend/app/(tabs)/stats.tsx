import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useEmailStore } from '../../store/emailStore';
import { useAuthStore } from '../../store/authStore';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import { Card } from '../../components/Card';

export default function Stats() {
  const { stats, fetchStats } = useEmailStore();
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      await fetchStats();
    } catch (error) {
      console.error('Load stats error:', error);
    }
  };

  const getPlanInfo = () => {
    switch (user?.plan) {
      case 'free':
        return { duration: '1 hour', color: COLORS.textSecondary };
      case 'pro':
        return { duration: '24 hours', color: COLORS.primary };
      case 'premium':
        return { duration: '7 days', color: COLORS.secondary };
      default:
        return { duration: 'N/A', color: COLORS.textSecondary };
    }
  };

  if (!stats) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Statistics</Text>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </SafeAreaView>
    );
  }

  const planInfo = getPlanInfo();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Statistics</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.planCard}>
          <View style={styles.planHeader}>
            <Ionicons name="star" size={32} color={planInfo.color} />
            <View style={styles.planInfo}>
              <Text style={styles.planName}>
                {user?.plan?.toUpperCase() || 'FREE'} Plan
              </Text>
              <Text style={styles.planDuration}>{planInfo.duration} expiry</Text>
            </View>
          </View>
        </Card>

        <View style={styles.statsGrid}>
          <Card style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons name="mail" size={32} color={COLORS.primary} />
            </View>
            <Text style={styles.statValue}>
              {stats.total_emails_generated || 0}
            </Text>
            <Text style={styles.statLabel}>Emails Generated</Text>
          </Card>

          <Card style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons name="mail-open" size={32} color={COLORS.secondary} />
            </View>
            <Text style={styles.statValue}>
              {stats.total_emails_received || 0}
            </Text>
            <Text style={styles.statLabel}>Emails Received</Text>
          </Card>

          <Card style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons name="checkmark-circle" size={32} color={COLORS.success} />
            </View>
            <Text style={styles.statValue}>
              {stats.active_emails_count || 0}
            </Text>
            <Text style={styles.statLabel}>Active Emails</Text>
          </Card>

          <Card style={styles.statCard}>
            <View style={styles.statIcon}>
              <Ionicons name="time" size={32} color={COLORS.warning} />
            </View>
            <Text style={styles.statValue}>
              {stats.expired_emails_count || 0}
            </Text>
            <Text style={styles.statLabel}>Expired Emails</Text>
          </Card>
        </View>

        <Card style={styles.infoCard}>
          <Text style={styles.infoTitle}>Plan Features</Text>
          <View style={styles.features}>
            {user?.plan === 'free' && (
              <>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark" size={20} color={COLORS.success} />
                  <Text style={styles.featureText}>1 hour email expiry</Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark" size={20} color={COLORS.success} />
                  <Text style={styles.featureText}>Basic features</Text>
                </View>
              </>
            )}
            {user?.plan === 'pro' && (
              <>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark" size={20} color={COLORS.success} />
                  <Text style={styles.featureText}>24 hour email expiry</Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark" size={20} color={COLORS.success} />
                  <Text style={styles.featureText}>Extend email duration</Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark" size={20} color={COLORS.success} />
                  <Text style={styles.featureText}>Unlimited requests</Text>
                </View>
              </>
            )}
            {user?.plan === 'premium' && (
              <>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark" size={20} color={COLORS.success} />
                  <Text style={styles.featureText}>7 day email expiry</Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark" size={20} color={COLORS.success} />
                  <Text style={styles.featureText}>All features included</Text>
                </View>
                <View style={styles.featureItem}>
                  <Ionicons name="checkmark" size={20} color={COLORS.success} />
                  <Text style={styles.featureText}>Email history</Text>
                </View>
              </>
            )}
          </View>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.md,
  },
  headerTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: SIZES.lg,
  },
  planCard: {
    marginBottom: SIZES.lg,
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.md,
  },
  planInfo: {
    flex: 1,
  },
  planName: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  planDuration: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SIZES.md,
    marginBottom: SIZES.lg,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    padding: SIZES.lg,
  },
  statIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SIZES.md,
  },
  statValue: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.xs,
  },
  statLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  infoCard: {
    marginBottom: SIZES.lg,
  },
  infoTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SIZES.md,
  },
  features: {
    gap: SIZES.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.sm,
  },
  featureText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
  },
});
