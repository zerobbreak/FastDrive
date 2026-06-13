import { NativeTabs } from 'expo-router/unstable-native-tabs';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

export default function AppTabs() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'unspecified' ? 'light' : scheme];

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      labelStyle={{ selected: { color: colors.text } }}>
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf="house.fill"
          md="home"
          src={require('@/assets/images/tabIcons/home.png')}
          renderingMode="template"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="purse">
        <NativeTabs.Trigger.Label>Purse</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf="wallet.pass.fill"
          md="wallet"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="booking">
        <NativeTabs.Trigger.Label>Booking</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf="calendar"
          md="calendar_today"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="repair">
        <NativeTabs.Trigger.Label>Repair</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf="wrench.and.screwdriver.fill"
          md="construction"
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="profile">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          sf="person.crop.circle.fill"
          md="person"
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
