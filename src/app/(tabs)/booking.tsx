import { useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SymbolView } from 'expo-symbols';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function BookingScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();

  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');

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

  const bookings = {
    upcoming: [
      {
        id: 'u1',
        title: 'Toyota Camry Hybrid',
        dateTime: 'Jun 15, 10:00 AM',
        location: 'Downtown Hub (Zone A)',
        status: 'Confirmed',
        details: 'Self-drive rental • 24 hours',
      },
    ],
    past: [
      {
        id: 'p1',
        title: 'Tesla Model 3',
        dateTime: 'Jun 11, 2:00 PM',
        location: 'Airport Terminal 2',
        status: 'Completed',
        details: 'Self-drive rental • 3 days',
      },
      {
        id: 'p2',
        title: 'BMW i4',
        dateTime: 'Jun 05, 9:00 AM',
        location: 'Westside Charging Station',
        status: 'Completed',
        details: 'Self-drive rental • 4 hours',
      },
    ],
  };

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}
    >
      <ThemedView style={styles.container}>
        {/* Header */}
        <ThemedView style={styles.header}>
          <ThemedText style={styles.title}>My Bookings</ThemedText>
          <ThemedText themeColor="textSecondary" style={styles.subtitle}>
            View and manage your active and past reservations
          </ThemedText>
        </ThemedView>

        {/* Tab Selector */}
        <ThemedView type="backgroundElement" style={styles.tabBar}>
          <Pressable
            style={[
              styles.tabItem,
              activeTab === 'upcoming' && { backgroundColor: theme.backgroundSelected },
            ]}
            onPress={() => setActiveTab('upcoming')}
          >
            <ThemedText style={{ fontWeight: '700', color: activeTab === 'upcoming' ? theme.text : theme.textSecondary }}>
              Upcoming
            </ThemedText>
          </Pressable>
          <Pressable
            style={[
              styles.tabItem,
              activeTab === 'past' && { backgroundColor: theme.backgroundSelected },
            ]}
            onPress={() => setActiveTab('past')}
          >
            <ThemedText style={{ fontWeight: '700', color: activeTab === 'past' ? theme.text : theme.textSecondary }}>
              Past Trips
            </ThemedText>
          </Pressable>
        </ThemedView>

        {/* Bookings List */}
        <ThemedView style={styles.listContainer}>
          {bookings[activeTab].length > 0 ? (
            bookings[activeTab].map((booking) => (
              <ThemedView key={booking.id} type="backgroundElement" style={styles.card}>
                <ThemedView style={styles.cardHeader}>
                  <View style={styles.titleWrapper}>
                    <SymbolView
                      name={{ ios: 'car.fill', android: 'directions_car', web: 'directions_car' }}
                      tintColor={theme.text}
                      size={20}
                    />
                    <ThemedText style={styles.cardTitle}>
                      {booking.title}
                    </ThemedText>
                  </View>
                  <View
                    style={[
                      styles.statusBadge,
                      {
                        backgroundColor:
                          booking.status === 'Confirmed'
                            ? '#dcfce7'
                            : theme.backgroundSelected,
                      },
                    ]}
                  >
                    <ThemedText
                      style={[
                        styles.statusText,
                        {
                          color: booking.status === 'Confirmed' ? '#15803d' : theme.textSecondary,
                        },
                      ]}
                    >
                      {booking.status}
                    </ThemedText>
                  </View>
                </ThemedView>

                <View style={styles.divider} />

                <View style={styles.cardDetails}>
                  <View style={styles.detailRow}>
                    <SymbolView
                      name={{ ios: 'calendar', android: 'calendar_today', web: 'calendar_today' }}
                      tintColor={theme.textSecondary}
                      size={14}
                    />
                    <ThemedText themeColor="textSecondary" style={styles.detailText}>
                      {booking.dateTime}
                    </ThemedText>
                  </View>

                  <View style={styles.detailRow}>
                    <SymbolView
                      name={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }}
                      tintColor={theme.textSecondary}
                      size={14}
                    />
                    <ThemedText themeColor="textSecondary" style={styles.detailText}>
                      {booking.location}
                    </ThemedText>
                  </View>

                  <View style={styles.detailRow}>
                    <SymbolView
                      name={{ ios: 'info.circle', android: 'info', web: 'info' }}
                      tintColor={theme.textSecondary}
                      size={14}
                    />
                    <ThemedText themeColor="textSecondary" style={styles.detailText}>
                      {booking.details}
                    </ThemedText>
                  </View>
                </View>

                {activeTab === 'upcoming' && (
                  <Pressable style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}>
                    <ThemedText style={styles.actionButtonText}>
                      Manage Booking
                    </ThemedText>
                  </Pressable>
                )}
              </ThemedView>
            ))
          ) : (
            <ThemedView style={styles.emptyContainer}>
              <SymbolView
                name={{ ios: 'calendar.badge.exclamationmark', android: 'event_busy', web: 'event_busy' }}
                tintColor={theme.textSecondary}
                size={48}
              />
              <ThemedText themeColor="textSecondary" style={styles.emptyText}>
                No bookings found.
              </ThemedText>
            </ThemedView>
          )}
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
  tabBar: {
    flexDirection: 'row',
    padding: Spacing.one,
    borderRadius: 16,
    gap: Spacing.one,
    borderWidth: 1,
    borderColor: '#E6E8EC',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.two,
    borderRadius: 12,
  },
  listContainer: {
    gap: Spacing.three,
  },
  card: {
    borderRadius: 20,
    padding: Spacing.three,
    gap: Spacing.two,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
    borderWidth: 1,
    borderColor: '#E6E8EC',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  titleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: 'transparent',
  },
  cardTitle: {
    fontFamily: 'Inter',
    fontWeight: '600',
    fontSize: 15,
  },
  statusBadge: {
    paddingVertical: Spacing.half,
    paddingHorizontal: Spacing.two,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#E6E8EC',
  },
  cardDetails: {
    gap: Spacing.one,
    backgroundColor: 'transparent',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
    backgroundColor: 'transparent',
  },
  detailText: {
    fontFamily: 'Inter',
    fontSize: 13,
  },
  actionButton: {
    borderWidth: 1,
    borderColor: '#E6E8EC',
    borderRadius: 12,
    paddingVertical: Spacing.two,
    alignItems: 'center',
    marginTop: Spacing.one,
  },
  actionButtonText: {
    fontFamily: 'Inter',
    fontSize: 13,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.7,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.six,
    gap: Spacing.two,
  },
  emptyText: {
    fontFamily: 'Inter',
    textAlign: 'center',
    marginTop: Spacing.two,
  },
});
