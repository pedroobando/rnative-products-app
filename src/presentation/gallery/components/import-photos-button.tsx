import { Pressable } from 'react-native';
import { SymbolView } from 'expo-symbols';

import { cameraButtonStyles } from '@/presentation/camera';

interface ImportPhotosButtonProps {
  onPress: () => void;
  disabled?: boolean;
  /** Posición absoluta desde arriba. */
  top: number;
  /** Posición absoluta desde la derecha. */
  right: number;
}

/** Botón de la esquina superior derecha: importa fotos del rollo del móvil. */
export const ImportPhotosButton = ({ onPress, disabled = false, top, right }: ImportPhotosButtonProps) => {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Importar fotos del rollo"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        cameraButtonStyles.iconButton,
        cameraButtonStyles.buttonOverlay,
        { position: 'absolute', top, right },
        (pressed || disabled) && cameraButtonStyles.buttonPressed,
      ]}
    >
      <SymbolView
        name={{ ios: 'photo.on.rectangle', android: 'photo_library', web: 'photo_library' }}
        size={24}
        tintColor="#FFFFFF"
      />
    </Pressable>
  );
};
