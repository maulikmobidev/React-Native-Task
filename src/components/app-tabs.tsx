import React from 'react';
import { Tabs } from 'expo-router';
import { TabBar } from './ui/tab-bar';

export default function AppTabs() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Dashboard',
        }}
      />
      <Tabs.Screen
        name="usage"
        options={{
          title: 'Usage',
        }}
      />
      <Tabs.Screen
        name="automations"
        options={{
          title: 'Automations',
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
