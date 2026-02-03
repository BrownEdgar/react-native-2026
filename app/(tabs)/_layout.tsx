import TabIcon from '@/components/TabIcon';
import { icons } from '@/constants/icons';
import { Tabs } from "expo-router";
import React from "react";

const tabScreenOptions = {
  headerShown: true,
  tabBarStyle: {
    backgroundColor: 'bg-primary',
    borderTopWidth: 0,

    borderTopColor: '#151312',
    borderWidth: 1,
    borderRadius: 30,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    marginHorizontal: 10,
    overflow: 'hidden' as const,
    height: 52,
  },
  tabBarShowLabel: false,
};

export default function TabsLayout() {
  return (
    <Tabs screenOptions={tabScreenOptions}>
      <Tabs.Screen
        name="index"
        options={{
          title: "",
          tabBarLabel: "Home",
          headerTransparent: true,
          headerBackground: () => null,
          headerTintColor: "#A8B5DB",
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.home} title="Home" />,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarLabel: "Search",
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.search} title="Search" />,
        }}
      />
      <Tabs.Screen
        name="saved"
        options={{
          title: "Saved",
          tabBarLabel: "Saved",
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.save} title="Saved" />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarLabel: "Profile",
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon={icons.person} title="Profile" />,
        }}
      />
    </Tabs>
  );
}
