import { BlurView } from 'expo-blur';
import { Animated, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useEffect, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';

function getTabIconName(routeName: string, isFocused: boolean) {
  if (routeName === 'Home') return isFocused ? 'home' : 'home-outline';
  if (routeName === 'Decisions') return isFocused ? 'list' : 'list-outline';
  return isFocused ? 'person' : 'person-outline';
}

function TabBarItem({
  label,
  isFocused,
  onPress,
  onLongPress,
}: {
  label: string;
  isFocused: boolean;
  onPress: () => void;
  onLongPress: () => void;
}) {
  const progress = useRef(new Animated.Value(isFocused ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(progress, {
      toValue: isFocused ? 1 : 0,
      useNativeDriver: true,
      tension: 220,
      friction: 20,
    }).start();
  }, [isFocused, progress]);

  const scale = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.08],
  });

  const iconColor = isFocused ? '#111827' : 'rgba(17, 24, 39, 0.65)';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.itemPressable}
    >
      <Animated.View style={[styles.itemInner, { transform: [{ scale }] }]}>
        <View style={[styles.activeBubble, isFocused && styles.activeBubbleVisible]}>
          <View
            pointerEvents="none"
            style={[styles.bubbleHighlight, isFocused && styles.bubbleHighlightVisible]}
          />
          <Ionicons
            name={getTabIconName(label, isFocused)}
            size={22}
            color={iconColor}
          />
        </View>
      </Animated.View>
    </Pressable>
  );
}

export function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.barContainer}>
      <BlurView
        intensity={45}
        tint="light"
        style={[
          styles.blurContainer,
          { height: 60 + insets.bottom, paddingBottom: insets.bottom },
        ]}
      >
        <View pointerEvents="none" style={styles.glassOverlay}>
          <View style={styles.glassTop} />
          <View style={styles.glassMid} />
          <View style={styles.glassBottom} />
        </View>
        <View style={styles.tabsRow}>
          {state.routes.map((route, index) => {
            const { options } = descriptors[route.key];
            const isFocused = state.index === index;
            const label = options.tabBarLabel ?? options.title ?? route.name;
            const labelText = typeof label === 'string' ? label : route.name;

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });

              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            const onLongPress = () => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            };

            return (
              <TabBarItem
                key={route.key}
                label={labelText}
                isFocused={isFocused}
                onPress={onPress}
                onLongPress={onLongPress}
              />
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  barContainer: {
    width: '100%',
  },
  blurContainer: {
    borderRadius: 0,
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.06)',
    overflow: 'hidden',
  },
  glassOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  glassTop: {
    flex: 0.4,
    backgroundColor: 'rgba(255,255,255,0.14)',
  },
  glassMid: {
    flex: 0.35,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  glassBottom: {
    flex: 0.25,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  tabsRow: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  itemPressable: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  itemInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeBubble: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  activeBubbleVisible: {
    backgroundColor: 'rgba(255,255,255,0.55)',
    ...(Platform.OS === 'ios'
      ? {
          shadowColor: '#ffffff',
          shadowOpacity: 0.28,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 4 },
        }
      : {
          elevation: 6,
        }),
  },
  bubbleHighlight: {
    position: 'absolute',
    top: 5,
    left: 6,
    width: 18,
    height: 12,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.0)',
    transform: [{ rotate: '-20deg' }],
  },
  bubbleHighlightVisible: {
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
});
