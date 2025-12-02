import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useEmailStore } from '../../store/emailStore';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import { Card } from '../../components/Card';
import { format } from 'date-fns';
import axios from 'axios';

const API_BASE = process.env.EXPO_PUBLIC_BACKEND_URL;

export default function EmailDetail() {
  const params = useLocalSearchParams();
  const { emailId } = params;
  const { selectedEmail, fetchEmailDetail, markAsRead } = useEmailStore();
  const [showHTML, setShowHTML] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (emailId) {
      loadEmail();
    }
  }, [emailId]);

  const loadEmail = async () => {
    try {
      setLoading(true);
      await fetchEmailDetail(emailId as string);
      await markAsRead(emailId as string, true);
    } catch (error) {
      console.error('Load email error:', error);
      Alert.alert('Error', 'Failed to load email');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadAttachment = async (attachmentId: string, filename: string) => {
    try {
      Alert.alert('Download', `Downloading ${filename}...`);
      // In a real app, you'd implement file download here
    } catch (error) {
      Alert.alert('Error', 'Failed to download attachment');
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Email Detail</Text>
          <View style={{ width: 44 }} />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (!selectedEmail) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Email Detail</Text>
          <View style={{ width: 44 }} />
        </View>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>Email not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Email Detail</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>From:</Text>
            <Text style={styles.infoValue}>{selectedEmail.from_email}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>To:</Text>
            <Text style={styles.infoValue}>{selectedEmail.temp_email}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Date:</Text>
            <Text style={styles.infoValue}>
              {format(new Date(selectedEmail.received_at), 'PPpp')}
            </Text>
          </View>
          <View style={styles.divider} />
          <Text style={styles.subject}>{selectedEmail.subject || '(No Subject)'}</Text>
        </Card>

        {selectedEmail.attachments && selectedEmail.attachments.length > 0 && (
          <Card style={styles.attachmentsCard}>
            <Text style={styles.attachmentsTitle}>Attachments</Text>
            {selectedEmail.attachments.map((attachment) => (
              <TouchableOpacity
                key={attachment.id}
                style={styles.attachmentItem}
                onPress={() =>
                  handleDownloadAttachment(attachment.id, attachment.filename)
                }
              >
                <Ionicons name="document" size={24} color={COLORS.primary} />
                <View style={styles.attachmentInfo}>
                  <Text style={styles.attachmentName}>{attachment.filename}</Text>
                  <Text style={styles.attachmentSize}>
                    {(attachment.size / 1024).toFixed(2)} KB
                  </Text>
                </View>
                <Ionicons name="download-outline" size={20} color={COLORS.primary} />
              </TouchableOpacity>
            ))}
          </Card>
        )}

        <Card style={styles.bodyCard}>
          <View style={styles.bodyHeader}>
            <Text style={styles.bodyTitle}>Message</Text>
            <TouchableOpacity
              style={styles.toggleButton}
              onPress={() => setShowHTML(!showHTML)}
            >
              <Text style={styles.toggleButtonText}>
                {showHTML ? 'Plain Text' : 'HTML'}
              </Text>
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.bodyContent}>
            <Text style={styles.bodyText}>
              {showHTML
                ? selectedEmail.body
                : selectedEmail.body.replace(/<[^>]*>/g, '')}
            </Text>
          </ScrollView>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SIZES.md,
    paddingVertical: SIZES.md,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FONTS.sizes.lg,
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
  infoCard: {
    marginBottom: SIZES.md,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: SIZES.sm,
  },
  infoLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    width: 60,
  },
  infoValue: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    flex: 1,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SIZES.md,
  },
  subject: {
    fontSize: FONTS.sizes.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  attachmentsCard: {
    marginBottom: SIZES.md,
  },
  attachmentsTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SIZES.md,
  },
  attachmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SIZES.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  attachmentInfo: {
    flex: 1,
    marginLeft: SIZES.md,
  },
  attachmentName: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    fontWeight: '500',
  },
  attachmentSize: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    marginTop: SIZES.xs / 2,
  },
  bodyCard: {
    marginBottom: SIZES.md,
  },
  bodyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SIZES.md,
  },
  bodyTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: '600',
    color: COLORS.text,
  },
  toggleButton: {
    paddingHorizontal: SIZES.md,
    paddingVertical: SIZES.xs,
    backgroundColor: COLORS.border,
    borderRadius: 8,
  },
  toggleButtonText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.text,
    fontWeight: '500',
  },
  bodyContent: {
    maxHeight: 400,
  },
  bodyText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    lineHeight: 22,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.textSecondary,
  },
});
