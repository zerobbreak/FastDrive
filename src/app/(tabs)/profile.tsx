import React from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useDashboardData } from '@/hooks/useDashboardData';

export default function ProfileScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const theme = useTheme();
  const { data } = useDashboardData();

  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };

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

  const name = data?.name || 'Thandi Molefe';
  const email = data?.name
    ? `${data.name.split(' ')[0].toLowerCase()}.${(data.name.split(' ')[1] || 'owner').toLowerCase()}@fairdrive.com`
    : 'thandi.molefe@fairdrive.com';

  const menuItems = [
    { id: '1', title: 'Account Settings', desc: 'Edit personal details and password', icon: 'person.text.rectangle.fill', iconAndroid: 'badge' },
    { id: '2', title: 'Driver\'s License & Verification', desc: 'Verify your ID and documents', icon: 'checkmark.seal.fill', iconAndroid: 'verified' },
    { id: '3', title: 'Payment Methods', desc: 'Manage credit cards and default purse', icon: 'creditcard.fill', iconAndroid: 'credit_card' },
    { id: '4', title: 'Vehicles & Garage', desc: 'Manage your owned and registered vehicles', icon: 'car.fill', iconAndroid: 'directions_car' },
    { id: '5', title: 'Help & Support', desc: 'FAQs, contact support, and user guides', icon: 'questionmark.circle.fill', iconAndroid: 'help' },
  ] as const;

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}
    >
      <ThemedView style={styles.container}>
        {/* Header */}
        <ThemedView style={styles.header}>
          <ThemedText style={styles.title}>My Profile</ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.subtitle}>
            Manage your account, settings, and documents
          </ThemedText>
        </ThemedView>

        {/* User Card */}
        <ThemedView type="backgroundSelected" style={styles.profileCard}>
          <View style={styles.avatarWrapper}>
            <SymbolView
              name={{ ios: 'person.crop.circle.fill', android: 'account_circle', web: 'account_circle' }}
              tintColor={theme.text}
              size={64}
            />
          </View>
          <View style={styles.profileDetails}>
            <ThemedText style={styles.userName}>
              {name}
            </ThemedText>
            <ThemedText type="code" themeColor="textSecondary" style={styles.userEmail}>
              {email}
            </ThemedText>
            <View style={styles.memberBadge}>
              <ThemedText type="code" style={styles.memberText}>
                GOLD MEMBER
              </ThemedText>
            </View>
          </View>
        </ThemedView>

        {/* Menu list */}
        <ThemedView style={styles.menuContainer}>
          {menuItems.map((item, idx) => (
            <Pressable
              key={item.id}
              style={({ pressed }) => [
                styles.menuRow,
                pressed && styles.pressed,
                idx < menuItems.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.backgroundSelected },
              ]}
            >
              <View style={styles.menuRowLeft}>
                <ThemedView type="backgroundElement" style={styles.menuIconWrapper}>
                  <SymbolView
                    name={{ ios: item.icon, android: item.iconAndroid, web: item.iconAndroid }}
                    tintColor={theme.text}
                    size={18}
                  />
                </ThemedView>
                <View style={styles.menuTextWrapper}>
                  <ThemedText style={styles.menuItemTitle}>{item.title}</ThemedText>
                  <ThemedText type="code" themeColor="textSecondary" style={styles.menuDesc}>
                    {item.desc}
                  </ThemedText>
                </View>
              </View>
              <SymbolView
                name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }}
                tintColor={theme.textSecondary}
                size={14}
              />
            </Pressable>
          ))}
        </ThemedView>

        {/* Logout Button */}
        <Pressable style={({ pressed }) => [styles.logoutButton, pressed && styles.pressed]}>
          <ThemedText style={styles.logoutText}>
            Log Out
          </ThemedText>
        </Pressable>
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
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.four,
    borderRadius: 24,
    gap: Spacing.four,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E6E8EC',
  },
  avatarWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  profileDetails: {
    flex: 1,
    gap: 2,
    backgroundColor: 'transparent',
  },
  userName: {
    fontFamily: 'Manrope',
    fontSize: 20,
    fontWeight: '700',
  },
  userEmail: {
    fontSize: 12,
  },
  memberBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#fef08a',
    borderRadius: 6,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    marginTop: Spacing.one,
  },
  memberText: {
    color: '#854d0e',
    fontSize: 9,
    fontWeight: '700',
  },
  menuContainer: {
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E6E8EC',
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.three,
  },
  menuRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
    backgroundColor: 'transparent',
  },
  menuIconWrapper: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E6E8EC',
  },
  menuTextWrapper: {
    gap: 1,
    backgroundColor: 'transparent',
  },
  menuItemTitle: {
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: '600',
  },
  menuDesc: {
    fontSize: 10,
  },
  logoutButton: {
    borderWidth: 1.5,
    borderColor: '#fca5a5',
    borderRadius: 16,
    paddingVertical: Spacing.three,
    alignItems: 'center',
    marginTop: Spacing.two,
  },
  logoutText: {
    fontFamily: 'Inter',
    fontSize: 15,
    fontWeight: '700',
    color: '#ef4444',
  },
  pressed: {
    opacity: 0.7,
  },
});
