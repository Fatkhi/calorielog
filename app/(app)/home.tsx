import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/Button';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '@/constants/theme';

export default function HomeScreen() {
  const { user, profile, signOut } = useAuth();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.greeting}>Welcome back! 👋</Text>
            <Text style={styles.email}>{user?.email}</Text>
          </View>

          {profile && (
            <View style={styles.goalsContainer}>
              <Text style={styles.sectionTitle}>Your Daily Goals</Text>

              <View style={styles.goalCards}>
                <GoalCard
                  emoji="🔥"
                  label="Calories"
                  value={profile.daily_calorie_goal}
                  unit="kcal"
                  color={Colors.accent}
                />
                <GoalCard
                  emoji="💪"
                  label="Protein"
                  value={profile.protein_goal}
                  unit="g"
                  color={Colors.primary}
                />
                <GoalCard
                  emoji="🍞"
                  label="Carbs"
                  value={profile.carbs_goal}
                  unit="g"
                  color="#F59E0B"
                />
                <GoalCard
                  emoji="🥑"
                  label="Fat"
                  value={profile.fat_goal}
                  unit="g"
                  color="#8B5CF6"
                />
              </View>
            </View>
          )}

          <View style={styles.placeholderContainer}>
            <Text style={styles.placeholderEmoji}>🚧</Text>
            <Text style={styles.placeholderTitle}>Coming Soon</Text>
            <Text style={styles.placeholderText}>
              Food logging, progress tracking, and insights will be available here.
            </Text>
          </View>

          <Button
            title="Sign Out"
            onPress={signOut}
            variant="outline"
            style={styles.signOutButton}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

interface GoalCardProps {
  emoji: string;
  label: string;
  value: number;
  unit: string;
  color: string;
}

function GoalCard({ emoji, label, value, unit, color }: GoalCardProps) {
  return (
    <View style={styles.goalCard}>
      <Text style={styles.goalEmoji}>{emoji}</Text>
      <Text style={styles.goalLabel}>{label}</Text>
      <View style={styles.goalValueContainer}>
        <Text style={[styles.goalValue, { color }]}>{value}</Text>
        <Text style={styles.goalUnit}>{unit}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  header: {
    marginBottom: Spacing.xl,
  },
  greeting: {
    fontSize: FontSizes.xxl,
    fontWeight: FontWeights.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  email: {
    fontSize: FontSizes.md,
    color: Colors.text,
    opacity: 0.6,
  },
  goalsContainer: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  goalCards: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  goalCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.white,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  goalEmoji: {
    fontSize: 32,
    marginBottom: Spacing.xs,
  },
  goalLabel: {
    fontSize: FontSizes.sm,
    color: Colors.text,
    opacity: 0.7,
    marginBottom: Spacing.xs,
  },
  goalValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  goalValue: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
  },
  goalUnit: {
    fontSize: FontSizes.sm,
    color: Colors.text,
    opacity: 0.6,
  },
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.xl,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  placeholderEmoji: {
    fontSize: 64,
    marginBottom: Spacing.md,
  },
  placeholderTitle: {
    fontSize: FontSizes.xl,
    fontWeight: FontWeights.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  placeholderText: {
    fontSize: FontSizes.md,
    color: Colors.text,
    opacity: 0.7,
    textAlign: 'center',
  },
  signOutButton: {
    marginTop: 'auto',
  },
});
