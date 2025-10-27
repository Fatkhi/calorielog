import { Redirect } from 'expo-router';

export default function Index() {
  // This will be handled by the root layout navigation logic
  return <Redirect href="/(auth)/welcome" />;
}
