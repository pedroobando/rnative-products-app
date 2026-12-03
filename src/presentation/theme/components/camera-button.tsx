import { SymbolView } from 'expo-symbols';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../hooks/use-theme';

interface CameraButtonProps {
  onPress: () => void;
}

export const CameraButton = ({ onPress }: CameraButtonProps) => {
  const theme = useTheme();
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel="Cambiar imagen"
      hitSlop={8}
      onPress={onPress}
      style={styles.headerButton}
    >
      <SymbolView
        name={{ ios: 'camera', android: 'photo_camera', web: 'photo_camera' }}
        size={24}
        tintColor={theme.primary}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  headerButton: {
    padding: 4,
  },
});
