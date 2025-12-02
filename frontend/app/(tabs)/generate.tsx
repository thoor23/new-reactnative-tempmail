import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useEmailStore } from '../../store/emailStore';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import Clipboard from '@react-native-clipboard/clipboard';

const DOMAINS = [
  'tempmail.com',
  'throwaway.email',
  'temp-mail.org',
  'guerrillamail.com',
];

export default function Generate() {
  const [selectedDomain, setSelectedDomain] = useState(DOMAINS[0]);
  const [customUsername, setCustomUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const { generateEmail, setCurrentTempEmail } = useEmailStore();

  const handleGenerate = async () => {
    setLoading(true);
    try {
      await generateEmail(selectedDomain, customUsername);
      Alert.alert(
        'Success!',
        'Temporary email generated successfully',
        [
          {
            text: 'View Inbox',
            onPress: () => router.push('/(tabs)/inbox'),
          },
          { text: 'OK' },
        ]
      );
      setCustomUsername('');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Generate Email</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons name="add-circle" size={80} color={COLORS.primary} />
        </View>

        <Text style={styles.title}>Create Temporary Email</Text>
        <Text style={styles.subtitle}>
          Generate a disposable email address to protect your privacy
        </Text>

        <Card style={styles.formCard}>
          <Text style={styles.label}>Custom Username (Optional)</Text>
          <Input
            placeholder="Enter custom username"
            value={customUsername}
            onChangeText={setCustomUsername}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Select Domain</Text>
          <View style={styles.domains}>
            {DOMAINS.map((domain) => (
              <TouchableOpacity
                key={domain}
                style={[
                  styles.domainItem,
                  selectedDomain === domain && styles.selectedDomain,
                ]}
                onPress={() => setSelectedDomain(domain)}
                activeOpacity={0.7}
              >
                <Text
                  style={[
                    styles.domainText,
                    selectedDomain === domain && styles.selectedDomainText,
                  ]}
                >
                  @{domain}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.previewContainer}>
            <Text style={styles.previewLabel}>Preview:</Text>
            <View style={styles.previewEmail}>
              <Text style={styles.previewText}>
                {customUsername || 'random-id'}@{selectedDomain}
              </Text>
            </View>
          </View>

          <Button
            title="Generate Email"
            onPress={handleGenerate}
            loading={loading}
            style={styles.generateButton}
          />
        </Card>

        <Card style={styles.infoCard}>
          <View style={styles.infoItem}>
            <Ionicons name="shield-checkmark" size={24} color={COLORS.success} />
            <Text style={styles.infoText}>Protects your real email</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="time" size={24} color={COLORS.warning} />
            <Text style={styles.infoText}>Auto-expires based on plan</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="flash" size={24} color={COLORS.primary} />
            <Text style={styles.infoText}>Instant setup, no verification</Text>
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
  content: {
    padding: SIZES.lg,
  },
  iconContainer: {
    alignSelf: 'center',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: COLORS.cardBackground,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SIZES.lg,
  },
  title: {
    fontSize: FONTS.sizes.xl,
    fontWeight: 'bold',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: SIZES.sm,
  },
  subtitle: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SIZES.xl,
  },
  formCard: {
    marginBottom: SIZES.lg,
  },
  label: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    fontWeight: '600',
    marginBottom: SIZES.sm,
  },
  domains: {
    gap: SIZES.sm,
  },
  domainItem: {
    paddingVertical: SIZES.md,
    paddingHorizontal: SIZES.md,
    backgroundColor: COLORS.background,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  selectedDomain: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary + '20',
  },
  domainText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.text,
    fontWeight: '500',
  },
  selectedDomainText: {
    color: COLORS.primary,
  },
  previewContainer: {
    marginTop: SIZES.lg,
    marginBottom: SIZES.lg,
  },
  previewLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    marginBottom: SIZES.sm,
  },
  previewEmail: {
    backgroundColor: COLORS.background,
    padding: SIZES.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  previewText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.primary,
    fontWeight: '600',
  },
  generateButton: {
    marginTop: SIZES.sm,
  },
  infoCard: {
    gap: SIZES.md,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.md,
  },
  infoText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.text,
    flex: 1,
  },
});
