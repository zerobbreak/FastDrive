import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function RepairScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top || Spacing.four,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    ios: {
      paddingTop: Spacing.four,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  const repairLogs = [
    { id: 'r1', type: 'Oil & Filter Change', date: 'May 24, 2026', status: 'Completed', cost: 'R1,150.00' },
    { id: 'r2', type: 'Front Brake Pad Replacement', date: 'Mar 12, 2026', status: 'Completed', cost: 'R3,200.00' },
    { id: 'r3', type: 'Tire Rotation & Balance', date: 'Jan 08, 2026', status: 'Completed', cost: 'R850.00' },
  ];

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}
    >
      <ThemedView style={styles.container}>
        {/* Header */}
        <ThemedView style={styles.header}>
          <ThemedText style={styles.title}>Vehicle Repair</ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.subtitle}>
            Diagnose issues, schedule repairs, and view maintenance history
          </ThemedText>
        </ThemedView>

        {/* Diagnostic Status Card */}
        <ThemedView type="backgroundSelected" style={styles.statusCard}>
          <View style={styles.statusHeader}>
            <SymbolView
              name={{ ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' }}
              tintColor="#22c55e"
              size={24}
            />
            <ThemedText style={styles.statusTitle}>
              All Systems Operational
            </ThemedText>
          </View>
          <ThemedText themeColor="textSecondary" style={styles.statusDesc}>
            Last diagnostic scan completed on June 12, 2026. No active fault codes detected.
          </ThemedText>

          <Pressable style={({ pressed }) => [styles.scanButton, pressed && styles.pressed]}>
            <SymbolView
              name={{ ios: 'play.fill', android: 'play_arrow', web: 'play_arrow' }}
              tintColor="#ffffff"
              size={12}
            />
            <ThemedText style={styles.scanButtonText}>
              Run Diagnostic Scan
            </ThemedText>
          </Pressable>
        </ThemedView>

        {/* Quick Help Section */}
        <View style={styles.gridContainer}>
          <Pressable style={({ pressed }) => [styles.gridItem, pressed && styles.pressed]}>
            <ThemedView type="backgroundElement" style={styles.gridIconWrapper}>
              <SymbolView
                name={{ ios: 'wrench.and.screwdriver.fill', android: 'handyman', web: 'handyman' }}
                tintColor={theme.text}
                size={22}
              />
            </ThemedView>
            <ThemedText style={styles.gridItemTitle}>Schedule Service</ThemedText>
            <ThemedText type="code" themeColor="textSecondary" style={styles.gridDesc}>
              Book maintenance
            </ThemedText>
          </Pressable>

          <Pressable style={({ pressed }) => [styles.gridItem, pressed && styles.pressed]}>
            <ThemedView type="backgroundElement" style={styles.gridIconWrapper}>
              <SymbolView
                name={{ ios: 'phone.fill', android: 'phone', web: 'phone' }}
                tintColor="#ef4444"
                size={22}
              />
            </ThemedView>
            <ThemedText style={[styles.gridItemTitle, { color: '#ef4444' }]}>
              Roadside Help
            </ThemedText>
            <ThemedText type="code" themeColor="textSecondary" style={styles.gridDesc}>
              24/7 assistance
            </ThemedText>
          </Pressable>
        </View>

        {/* Maintenance Log */}
        <ThemedView style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>Service History</ThemedText>
        </ThemedView>

        <ThemedView type="backgroundElement" style={styles.logsContainer}>
          {repairLogs.map((log, idx) => (
            <ThemedView
              key={log.id}
              style={[
                styles.logRow,
                idx < repairLogs.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.backgroundSelected },
              ]}
            >
              <View style={styles.logLeft}>
                <SymbolView
                  name={{ ios: 'doc.plaintext.fill', android: 'description', web: 'description' }}
                  tintColor={theme.textSecondary}
                  size={18}
                />
                <View style={styles.logDetails}>
                  <ThemedText style={styles.logType}>{log.type}</ThemedText>
                  <ThemedText type="code" themeColor="textSecondary" style={styles.logDate}>
                    {log.date}
                  </ThemedText>
                </View>
              </View>
              <View style={styles.logRight}>
                <ThemedText style={styles.logCost}>{log.cost}</ThemedText>
                <ThemedText type="code" style={styles.completedText}>
                  {log.status}
                </ThemedText>
              </View>
            </ThemedView>
          ))}
        </ThemedView>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  header: {
    gap: Spacing.one,
    paddingVertical: Spacing.three,
  },
  title: {
    fontFamily: 'Manrope',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontFamily: 'Inter',
    fontSize: 14,
    lineHeight: 20,
  },
  statusCard: {
    padding: Spacing.four,
    borderRadius: 24,
    gap: Spacing.three,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E6E8EC',
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: 'transparent',
  },
  statusTitle: {
    fontFamily: 'Inter',
    fontWeight: '700',
    fontSize: 15,
  },
  statusDesc: {
    fontFamily: 'Inter',
    fontSize: 13,
    lineHeight: 18,
  },
  scanButton: {
    backgroundColor: '#3b82f6',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.two,
    borderRadius: 12,
    gap: Spacing.one,
  },
  scanButtonText: {
    fontFamily: 'Inter',
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '600',
  },
  gridContainer: {
    flexDirection: 'row',
    gap: Spacing.three,
  },
  gridItem: {
    flex: 1,
    padding: Spacing.three,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E6E8EC',
    gap: Spacing.one,
  },
  gridIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.one,
    borderWidth: 1,
    borderColor: '#E6E8EC',
  },
  gridItemTitle: {
    fontFamily: 'Inter',
    fontSize: 13,
    fontWeight: '600',
  },
  gridDesc: {
    fontSize: 10,
  },
  sectionHeader: {
    paddingTop: Spacing.two,
  },
  sectionTitle: {
    fontFamily: 'Manrope',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.5,
  },
  logsContainer: {
    borderRadius: 20,
    paddingHorizontal: Spacing.three,
    borderWidth: 1,
    borderColor: '#E6E8EC',
  },
  logRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.three,
  },
  logLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: 'transparent',
  },
  logDetails: {
    gap: 2,
    backgroundColor: 'transparent',
  },
  logType: {
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: '600',
  },
  logDate: {
    fontSize: 10,
  },
  logRight: {
    alignItems: 'flex-end',
    gap: 2,
    backgroundColor: 'transparent',
  },
  logCost: {
    fontFamily: 'Manrope',
    fontSize: 14,
    fontWeight: '700',
  },
  completedText: {
    color: '#15803d',
    fontSize: 9,
    textTransform: 'uppercase',
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.7,
  },
});
