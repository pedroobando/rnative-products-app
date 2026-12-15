import { Pressable } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { cameraButtonStyles } from './camera-button-styles';

interface CloseButtonProps {
  /** Sale de la vista de la cámara. */
  onPress: () => void;
}

export const CloseButton = ({ onPress }: CloseButtonProps) => {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Cerrar cámara"
      style={({ pressed }) => [
        cameraButtonStyles.iconButton,
        cameraButtonStyles.buttonOverlay,
        pressed && cameraButtonStyles.buttonPressed,
      ]}
      onPress={onPress}
    >
      <SymbolView
        name={{ ios: 'arrow.left', android: 'arrow_back', web: 'arrow_back' }}
        size={26}
        tintColor="#FFFFFF"
      />
    </Pressable>
  );
};
