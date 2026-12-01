import { ThemedText, useTheme } from '@/presentation/theme';
import { View } from 'react-native';

const HomeScreen = () => {
  const { primary } = useTheme();

  return (
    <View style={{ flex: 1 }}>
      <ThemedText style={{ fontFamily: 'mono', height: '30' }}>HomeScreen</ThemedText>
      <ThemedText style={{ fontFamily: 'KanitBold', color: primary }}>HomeScreen</ThemedText>
      <ThemedText style={{ fontFamily: 'KanitThin' }}>HomeScreen</ThemedText>
      <ThemedText style={{ fontFamily: 'KanitRegular', color: primary }}>HomeScreen</ThemedText>
    </View>
  );
};

export default HomeScreen;
