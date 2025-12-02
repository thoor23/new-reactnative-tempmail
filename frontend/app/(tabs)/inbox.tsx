import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import Clipboard from '@react-native-clipboard/clipboard';
import { Ionicons } from '@expo/vector-icons';
import { useEmailStore } from '../../store/emailStore';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { format, formatDistanceToNow } from 'date-fns';

export default function Inbox() {
  const {
    currentTempEmail,
    emails,
    fetchInbox,
    fetchTempEmails,
    setCurrentTempEmail,
  } = useEmailStore();
  const [refreshing, setRefreshing] = useState(false);
  const [polling, setPolling] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    loadData();

    // Auto-poll every 15 seconds
    const interval = setInterval(() => {
      if (currentTempEmail) {
        fetchInbox(currentTempEmail.email);
      }
    }, 15000);

    setPolling(interval);

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [currentTempEmail]);

  const loadData = async () => {
    try {
      await fetchTempEmails();
    } catch (error) {
      console.error('Load data error:', error);
    }
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await fetchTempEmails();
      if (currentTempEmail) {
        await fetchInbox(currentTempEmail.email);
      }
    } catch (error) {
      console.error('Refresh error:', error);
    } finally {
      setRefreshing(false);
    }
  }, [currentTempEmail]);

  const handleCopyEmail = () => {
    if (currentTempEmail) {
      Clipboard.setString(currentTempEmail.email);
      Alert.alert('Copied!', 'Email address copied to clipboard');
    }
  };

  const getTimeRemaining = () => {
    if (!currentTempEmail) return 'No email selected';
    
    const expiresAt = new Date(currentTempEmail.expires_at);
    const now = new Date();
    
    if (expiresAt <= now) {
      return 'Expired';
    }
    
    return formatDistanceToNow(expiresAt, { addSuffix: true });
  };

  const renderEmailItem = ({ item }: any) => (
    <TouchableOpacity
      onPress={() => router.push({
        pathname: '/(tabs)/email-detail',
        params: { emailId: item.id },
      })}
      activeOpacity={0.7}
    >
      <Card style={[styles.emailCard, !item.is_read && styles.unreadCard]}>
        <View style={styles.emailHeader}>
          <Text style={styles.emailFrom} numberOfLines={1}>
            {item.from_email}
          </Text>
          <Text style={styles.emailTime}>
            {format(new Date(item.received_at), 'HH:mm')}
          </Text>
        </View>
        <Text style={styles.emailSubject} numberOfLines={1}>
          {item.subject || '(No Subject)'}
        </Text>
        <Text style={styles.emailPreview} numberOfLines={2}>
          {item.body.replace(/<[^>]*>/g, '')}
        </Text>
        {item.attachments && item.attachments.length > 0 && (
          <View style={styles.attachmentBadge}>
            <Ionicons name="attach" size={14} color={COLORS.textSecondary} />
            <Text style={styles.attachmentText}>
              {item.attachments.length} attachment(s)
            </Text>
          </View>
        )}
        {!item.is_read && <View style={styles.unreadDot} />}
      </Card>
    </TouchableOpacity>
  );

  if (!currentTempEmail) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Inbox</Text>
        </View>
        <View style={styles.emptyState}>
          <Ionicons name="mail-open-outline" size={80} color={COLORS.textSecondary} />
          <Text style={styles.emptyTitle}>No Temp Email</Text>
          <Text style={styles.emptySubtitle}>
            Generate a temporary email to start receiving messages
          </Text>
          <Button
            title="Generate Email"
            onPress={() => router.push('/(tabs)/generate')}
            style={styles.generateButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Inbox</Text>
        <TouchableOpacity onPress={() => router.push('/(tabs)/my-emails')}>
          <Ionicons name="swap-horizontal" size={24} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <Card style={styles.emailInfoCard}>
        <View style={styles.emailInfo}>
          <Text style={styles.emailLabel}>Current Email</Text>
          <View style={styles.emailAddressContainer}>
            <Text style={styles.emailAddress} numberOfLines={1}>
              {currentTempEmail.email}
            </Text>
            <TouchableOpacity
              onPress={handleCopyEmail}
              style={styles.copyButton}
            >
              <Ionicons name="copy-outline" size={20} color={COLORS.primary} />
            </TouchableOpacity>
          </View>
          <View style={styles.expiryContainer}>
            <Ionicons name="time-outline" size={16} color={COLORS.warning} />
            <Text style={styles.expiryText}>
              Expires {getTimeRemaining()}
            </Text>
          </View>
        </View>
      </Card>

      <View style={styles.inboxHeader}>
        <Text style={styles.inboxTitle}>Messages</Text>
        <Text style={styles.inboxCount}>{emails.length}</Text>
      </View>

      <FlatList
        data={emails}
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
          <View style={styles.emptyInbox}>
            <Ionicons name="mail-outline" size={60} color={COLORS.textSecondary} />
            <Text style={styles.emptyInboxText}>No messages yet</Text>
            <Text style={styles.emptyInboxSubtext}>
              Pull down to refresh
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
  emailInfoCard: {
    marginHorizontal: SIZES.lg,
    marginBottom: SIZES.md,
  },
  emailInfo: {
    gap: SIZES.sm,
  },
  emailLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
  },
  emailAddressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  emailAddress: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    fontWeight: '600',
    flex: 1,
  },
  copyButton: {
    padding: SIZES.sm,
    marginLeft: SIZES.sm,
  },
  expiryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.xs,
  },
  expiryText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.warning,
  },
  inboxHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.lg,
    paddingVertical: SIZES.sm,
  },
  inboxTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  inboxCount: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  listContent: {
    paddingHorizontal: SIZES.lg,
    paddingBottom: SIZES.lg,
  },
  emailCard: {
    marginBottom: SIZES.md,
    position: 'relative',
  },
  unreadCard: {
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
  },
  emailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.xs,
  },
  emailFrom: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    fontWeight: '600',
    flex: 1,
  },
  emailTime: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
  },
  emailSubject: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    fontWeight: '500',
    marginBottom: SIZES.xs,
  },
  emailPreview: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  attachmentBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: SIZES.sm,
    gap: SIZES.xs,
  },
  attachmentText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
  },
  unreadDot: {
    position: 'absolute',
    top: SIZES.md,
    right: SIZES.md,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primary,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: SIZES.xl,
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
    marginBottom: SIZES.xl,
  },
  generateButton: {
    width: '100%',
  },
  emptyInbox: {
    alignItems: 'center',
    paddingVertical: SIZES.xxl,
  },
  emptyInboxText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.textSecondary,
    marginTop: SIZES.md,
  },
  emptyInboxSubtext: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginTop: SIZES.xs,
  },
});
