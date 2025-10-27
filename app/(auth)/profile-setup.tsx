import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { Colors, Spacing, FontSizes, FontWeights, BorderRadius } from '@/constants/theme';

export default function ProfileSetupScreen() {
  const router = useRouter();
  const { updateProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [goals, setGoals] = useState({
    dailyCalorieGoal: '2000',
    proteinGoal: '150',
    carbsGoal: '200',
    fatGoal: '65',
  });
  const [errors, setErrors] = useState<{
    dailyCalorieGoal?: string;
    proteinGoal?: string;
    carbsGoal?: string;
    fatGoal?: string;
  }>({});

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    // Validate each goal
    const fields: (keyof typeof goals)[] = [
      'dailyCalorieGoal',
      'proteinGoal',
      'carbsGoal',
      'fatGoal',
    ];

    fields.forEach((field) => {
      const value = parseInt(goals[field]);
      if (!goals[field]) {
        newErrors[field] = 'This field is required';
      } else if (isNaN(value) || value <= 0) {
        newErrors[field] = 'Please enter a valid number';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    setLoading(true);
    const { error } = await updateProfile({
      daily_calorie_goal: parseInt(goals.dailyCalorieGoal),
      protein_goal: parseInt(goals.proteinGoal),
      carbs_goal: parseInt(goals.carbsGoal),
      fat_goal: parseInt(goals.fatGoal),
      profile_completed: true,
    });
    setLoading(false);

    if (error) {
      Alert.alert('Save Failed', error.message);
    } else {
      // Navigate to home dashboard
      router.replace('/(app)/home');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.iconContainer}>
                <Text style={styles.icon}>🎯</Text>
              </View>
              <Text style={styles.title}>Set Your Goals</Text>
              <Text style={styles.subtitle}>
                Let&apos;s personalize your nutrition targets to help you succeed
              </Text>
            </View>

            <View style={styles.form}>
              <View style={styles.goalSection}>
                <Text style={styles.sectionTitle}>Daily Targets</Text>

                <Input
                  label="Daily Calorie Goal"
                  placeholder="2000"
                  value={goals.dailyCalorieGoal}
                  onChangeText={(text) => {
                    setGoals({ ...goals, dailyCalorieGoal: text });
                    if (errors.dailyCalorieGoal)
                      setErrors({ ...errors, dailyCalorieGoal: undefined });
                  }}
                  error={errors.dailyCalorieGoal}
                  keyboardType="numeric"
                />

                <Input
                  label="Protein Goal (grams)"
                  placeholder="150"
                  value={goals.proteinGoal}
                  onChangeText={(text) => {
                    setGoals({ ...goals, proteinGoal: text });
                    if (errors.proteinGoal)
                      setErrors({ ...errors, proteinGoal: undefined });
                  }}
                  error={errors.proteinGoal}
                  keyboardType="numeric"
                />

                <Input
                  label="Carbs Goal (grams)"
                  placeholder="200"
                  value={goals.carbsGoal}
                  onChangeText={(text) => {
                    setGoals({ ...goals, carbsGoal: text });
                    if (errors.carbsGoal)
                      setErrors({ ...errors, carbsGoal: undefined });
                  }}
                  error={errors.carbsGoal}
                  keyboardType="numeric"
                />

                <Input
                  label="Fat Goal (grams)"
                  placeholder="65"
                  value={goals.fatGoal}
                  onChangeText={(text) => {
                    setGoals({ ...goals, fatGoal: text });
                    if (errors.fatGoal) setErrors({ ...errors, fatGoal: undefined });
                  }}
                  error={errors.fatGoal}
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.tipContainer}>
                <Text style={styles.tipEmoji}>💡</Text>
                <Text style={styles.tipText}>
                  Don&apos;t worry! You can always adjust these goals later in your profile
                  settings.
                </Text>
              </View>

              <Button
                title="Save & Get Started"
                onPress={handleSave}
                loading={loading}
                style={styles.saveButton}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  keyboardView: {
    flex: 1,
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
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: Colors.white,
    borderRadius: BorderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    fontSize: FontSizes.xxxl,
    fontWeight: FontWeights.bold,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSizes.md,
    color: Colors.text,
    opacity: 0.7,
    textAlign: 'center',
    paddingHorizontal: Spacing.md,
  },
  form: {
    flex: 1,
  },
  goalSection: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: FontWeights.semibold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  tipContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
    alignItems: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  tipEmoji: {
    fontSize: FontSizes.xl,
    marginRight: Spacing.sm,
  },
  tipText: {
    flex: 1,
    fontSize: FontSizes.sm,
    color: Colors.text,
    opacity: 0.8,
    lineHeight: 20,
  },
  saveButton: {
    marginTop: 'auto',
  },
});
