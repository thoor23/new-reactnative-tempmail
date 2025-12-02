import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Clipboard from '@react-native-clipboard/clipboard';
import { useEmailStore } from '../../store/emailStore';
import { useAuthStore } from '../../store/authStore';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import { Card } from '../../components/Card';
import { formatDistanceToNow } from 'date-fns';

export default function MyEmails() {
  const { tempEmails, fetchTempEmails, deleteTempEmail, setCurrentTempEmail, fetchInbox } =
    useEmailStore();
  const user = useAuthStore((state) => state.user);
  const [filter, setFilter] = useState<'all' | 'active' | 'expired'>('all');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      await fetchTempEmails();
    } catch (error) {
      console.error('Load data error:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    try {
      await fetchTempEmails();
    } catch (error) {
      console.error('Refresh error:', error);
    } finally {
      setRefreshing(false);
    }
  };

  const handleCopyEmail = (email: string) => {
    Clipboard.setString(email);
    Alert.alert('Copied!', 'Email address copied to clipboard');
  };

  const handleDeleteEmail = (email: string) => {
    Alert.alert(
      'Delete Email',
      'Are you sure you want to delete this temporary email?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTempEmail(email);
              Alert.alert('Success', 'Email deleted successfully');
            } catch (error: any) {
              Alert.alert('Error', error.message);
            }
          },
        },
      ]
    );
  };

  const handleSelectEmail = async (tempEmail: any) => {
    setCurrentTempEmail(tempEmail);
    await fetchInbox(tempEmail.email);
    router.push('/(tabs)/inbox');
  };

  const filteredEmails = tempEmails.filter((email) => {
    if (filter === 'all') return true;
    if (filter === 'active') return email.is_active;
    if (filter === 'expired') return !email.is_active;
    return true;
  });

  const renderEmailItem = ({ item }: any) => {
    const isExpired = new Date(item.expires_at) <= new Date();

    return (
      <TouchableOpacity
        onPress={() => handleSelectEmail(item)}
        activeOpacity={0.7}
      >
        <Card style={[styles.emailCard, isExpired && styles.expiredCard]}>
          <View style={styles.emailHeader}>
            <View style={styles.emailInfo}>
              <Text style={styles.emailAddress} numberOfLines={1}>
                {item.email}
              </Text>
              <View style={styles.statusContainer}>
                <View
                  style={[
                    styles.statusDot,
                    { backgroundColor: isExpired ? COLORS.error : COLORS.success },
                  ]}
                />
                <Text style={styles.expiryText}>
                  {isExpired
                    ? 'Expired'
                    : `Expires ${formatDistanceToNow(new Date(item.expires_at), {
                        addSuffix: true,
                      })}`}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleCopyEmail(item.email)}
            >
              <Ionicons name="copy-outline" size={20} color={COLORS.primary} />
              <Text style={styles.actionText}>Copy</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleSelectEmail(item)}
            >
              <Ionicons name="mail-outline" size={20} color={COLORS.primary} />
              <Text style={styles.actionText}>View</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButton}
              onPress={() => handleDeleteEmail(item.email)}
            >
              <Ionicons name="trash-outline" size={20} color={COLORS.error} />
              <Text style={[styles.actionText, { color: COLORS.error }]}>Delete</Text>
            </TouchableOpacity>
          </View>
        </Card>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Emails</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/generate')}>
          <Ionicons name="add-circle" size={28} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.filters}>
        {['all', 'active', 'expired'].map((f) => (
          <TouchableOpacity
            key={f}
            style={[
              styles.filterButton,
              filter === f && styles.activeFilterButton,
            ]}
            onPress={() => setFilter(f as any)}
          >
            <Text
              style={[
                styles.filterText,
                filter === f && styles.activeFilterText,
              ]}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredEmails}
        renderItem={renderEmailItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={COLORS.primary}
          />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="folder-open-outline" size={80} color={COLORS.textSecondary} />
            <Text style={styles.emptyTitle}>No Emails</Text>
            <Text style={styles.emptySubtitle}>
              Generate your first temporary email to get started
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.md,
  },
  headerTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  filters: {
    flexDirection: 'row',
    gap: SIZES.sm,
    paddingHorizontal: SIZES.lg,
    paddingBottom: SIZES.md,
  },
  filterButton: {
    flex: 1,
    paddingVertical: SIZES.sm,
    paddingHorizontal: SIZES.md,
    backgroundColor: COLORS.cardBackground,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
  },
  activeFilterButton: {
    backgroundColor: COLORS.primary + '20',
    borderColor: COLORS.primary,
  },
  filterText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  activeFilterText: {
    color: COLORS.primary,
  },
  listContent: {
    paddingHorizontal: SIZES.lg,
    paddingBottom: SIZES.lg,
  },
  emailCard: {
    marginBottom: SIZES.md,
  },
  expiredCard: {
    opacity: 0.6,
  },
  emailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  emailInfo: {
    flex: 1,
  },
  emailAddress: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    fontWeight: '600',
    marginBottom: SIZES.xs,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.xs,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  expiryText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    gap: SIZES.sm,
    paddingTop: SIZES.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SIZES.xs,
    paddingVertical: SIZES.sm,
  },
  actionText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.primary,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: SIZES.xxl * 2,
  },
  emptyTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    marginTop: SIZES.lg,
    marginBottom: SIZES.sm,
  },
  emptySubtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
