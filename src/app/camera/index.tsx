import { ThemedButton, ThemedText, ThemedView, useTheme } from '@/presentation/theme';
import { tryCatch } from '@/utils/try-catch';
import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useEffect, useRef, useState } from 'react';
import { Alert, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type QualityLevel = 'low' | 'normal' | 'hd';

// ── Constantes de diseño ────────────────────────────────────────────────
// Verde del botón de confirmar la foto.
const CONFIRM_COLOR = '#22c55e';

// Medidas compartidas por la barra inferior y el selector de calidad.
const BOTTOM_OFFSET = 30; // Distancia de la barra inferior al borde de la pantalla.
const SCREEN_PADDING_H = 32; // Margen horizontal de la barra inferior.
const SHUTTER_SIZE = 68; // Diámetro del obturador.
const SIDE_BUTTON_SIZE = 50; // Tamaño de los botones laterales.
const QUALITY_GAP = 16; // Separación entre el selector de calidad y el obturador.

// Orden de visualización: de arriba a abajo (HD primero).
const QUALITY_OPTIONS: { key: QualityLevel; label: string; value: number }[] = [
  { key: 'hd', label: 'Alta', value: 1 },
  { key: 'normal', label: 'Normal', value: 0.7 },
  { key: 'low', label: 'Baja', value: 0.3 },
];

export default function CameraScreen() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [quality, setQuality] = useState<QualityLevel>('normal');
  const [selectedImage, setSelectedImage] = useState<string | null | undefined>(null);
  const [permission, requestPermission] = useCameraPermissions();

  const cameraRef = useRef<CameraView>(null);
  const shutterPlayer = useAudioPlayer(require('@/assets/sounds/sound-camera-auto.wav'));

  useEffect(() => {
    // Permite que el sonido del obturador se oiga aunque el móvil esté en silencio (iOS).
    const configureAudio = async () => {
      const [, error] = await tryCatch(setAudioModeAsync({ playsInSilentMode: true }));
      if (error) {
        // El sonido es un extra: si falla, la app sigue funcionando sin él.
        console.error('Error configurando el modo de audio:', error);
      }
    };

    configureAudio();
  }, []);

  if (!permission) {
    // Camera permissions are still loading.
    return <ThemedView style={styles.container} />;
  }

  async function onRequestPermission() {
    const [, error] = await tryCatch(requestPermission());
    if (error) {
      console.error('Error solicitando permisos de cámara:', error);
      Alert.alert('Error', 'No se pudieron solicitar los permisos de la cámara.');
    }
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <ThemedView style={styles.container}>
        <ThemedText type="default" style={styles.permissionMessage}>
          Necesitamos permisos para utilizar la camara y la galeria
        </ThemedText>
        <View style={styles.permissionButtonWrapper}>
          <ThemedButton title="Solicitar Permisos" onPress={onRequestPermission} />
        </View>
      </ThemedView>
    );
  }

  const onShutterButtonPress = async () => {
    console.log('[shutter] pulsado, isLoaded:', shutterPlayer.isLoaded);
    if (!cameraRef.current) return;

    const selectedQuality = QUALITY_OPTIONS.find((q) => q.key === quality);

    const [picture, error] = await tryCatch(
      cameraRef.current.takePictureAsync({
        quality: selectedQuality?.value ?? 0.5,
        shutterSound: false,
      }),
    );

    if (error) {
      console.error('Error tomando la foto:', error);
      Alert.alert('Error', 'No se pudo tomar la foto. Inténtalo de nuevo.');
      return;
    }

    if (!picture) return;

    await shutterPlayer.seekTo(0);
    shutterPlayer.play();
    console.log('[shutter] play() llamado');
    setSelectedImage(picture.uri);
  };

  const flipCameraFacing = () => {
    setFacing((current) => (current === 'back' ? 'front' : 'back'));
  };

  const onReturnCancel = () => {
    //TODO: Limpiar el estado
    router.dismiss();
  };

  const onPictureAcepted = () => {
    // Todo: implementar boton
  };

  const onRetakeCancel = () => {
    setSelectedImage(undefined);
  };

  // ── Vista previa: foto tomada, confirmar o repetir ──
  if (selectedImage) {
    return (
      <ThemedView style={styles.container}>
        <Image source={{ uri: selectedImage }} style={styles.fullScreen} />

        <ReturnCancelButton onPress={onRetakeCancel} />

        <View style={styles.bottomBar}>
          <View style={styles.sideButton} />
          <ConfirImageButton onPress={onPictureAcepted} />
          <View style={styles.sideButton}>
            <RetakeImagenButton onPress={onRetakeCancel} />
          </View>
        </View>
      </ThemedView>
    );
  }

  // ── Cámara en vivo ──
  return (
    <ThemedView style={styles.container}>
      <CameraView ref={cameraRef} style={styles.fullScreen} facing={facing} />

      <ReturnCancelButton onPress={onReturnCancel} />

      <View style={styles.qualityContainer}>
        {QUALITY_OPTIONS.map((option) => (
          <QualityOption
            key={option.key}
            label={option.label}
            selected={quality === option.key}
            onPress={() => setQuality(option.key)}
          />
        ))}
      </View>

      <View style={styles.bottomBar}>
        <GalleryButton />
        <ShutterButton onPress={onShutterButtonPress} />
        <FlipCameraButton onPress={flipCameraFacing} />
      </View>
    </ThemedView>
  );
}

// ── Componentes auxiliares ──────────────────────────────────────────────

const QualityOption = ({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      hitSlop={8}
      style={[styles.qualityOption, selected && styles.qualityOptionSelected]}
    >
      <ThemedText style={[styles.qualityText, selected && styles.qualityTextSelected]}>
        {label}
      </ThemedText>
    </TouchableOpacity>
  );
};

const GalleryButton = ({ onPress = () => {} }: { onPress?: () => void }) => {
  return (
    <TouchableOpacity
      style={styles.sideButton}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Abrir galería"
    >
      <SymbolView
        name={{ ios: 'photo.on.rectangle', android: 'photo_library' }}
        size={34}
        tintColor={'white'}
      />
    </TouchableOpacity>
  );
};

const ShutterButton = ({ onPress = () => {} }) => {
  const { primary } = useTheme();

  return (
    <TouchableOpacity style={[styles.shutterButton, { borderColor: primary }]} onPress={onPress} />
  );
};

const FlipCameraButton = ({ onPress = () => {} }) => {
  return (
    <TouchableOpacity style={styles.sideButton} onPress={onPress}>
      <SymbolView
        name={{ ios: 'camera.rotate', android: 'flip_camera_android' }}
        size={38}
        tintColor={'white'}
      />
    </TouchableOpacity>
  );
};

const RetakeImagenButton = ({ onPress = () => {} }) => {
  return (
    <TouchableOpacity
      style={styles.sideButton}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Volver a tomar la foto"
    >
      <SymbolView
        name={{ ios: 'arrow.counterclockwise', android: 'replay' }}
        size={38}
        tintColor={'white'}
      />
    </TouchableOpacity>
  );
};

const ReturnCancelButton = ({ onPress = () => {} }) => {
  const insets = useSafeAreaInsets();

  return (
    <TouchableOpacity
      style={[styles.returnButton, { top: insets.top + 12, left: insets.left + 16 }]}
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel="Volver"
    >
      <SymbolView
        name={{ ios: 'arrow.left', android: 'arrow_back' }}
        size={26}
        tintColor={'white'}
      />
    </TouchableOpacity>
  );
};

const ConfirImageButton = ({ onPress = () => {} }) => {
  return (
    <TouchableOpacity
      style={[styles.shutterButton, { borderColor: CONFIRM_COLOR }]}
      onPress={onPress}
    >
      <SymbolView
        name={{ ios: 'checkmark', android: 'check' }}
        size={48}
        tintColor={CONFIRM_COLOR}
      />
    </TouchableOpacity>
  );
};

// ── Estilos ─────────────────────────────────────────────────────────────
// Orden: base → permisos → botón volver → barra inferior → botones → selector de calidad.
const styles = StyleSheet.create({
  // Base
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  fullScreen: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },

  // Pantalla de permisos
  permissionMessage: {
    textAlign: 'center',
    paddingBottom: 10,
    paddingHorizontal: 16,
  },
  permissionButtonWrapper: {
    marginHorizontal: 30,
    marginTop: 10,
  },

  // Botón volver (top/left se calculan con safe area en el componente)
  returnButton: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.45)',
    zIndex: 10,
  },

  // Barra inferior (controles de la cámara y confirmación de foto)
  bottomBar: {
    position: 'absolute',
    bottom: BOTTOM_OFFSET,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: SCREEN_PADDING_H,
  },

  // Botones de la barra
  sideButton: {
    width: SIDE_BUTTON_SIZE,
    height: SIDE_BUTTON_SIZE,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shutterButton: {
    width: SHUTTER_SIZE,
    height: SHUTTER_SIZE,
    borderRadius: SHUTTER_SIZE / 2,
    borderWidth: 6,
    borderColor: 'white', // Se sobreescribe en línea con el color del tema.
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Selector de calidad (flotando sobre la barra inferior)
  qualityContainer: {
    position: 'absolute',
    bottom: BOTTOM_OFFSET + SHUTTER_SIZE + QUALITY_GAP,
    right: SCREEN_PADDING_H,
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: 8,
  },
  qualityOption: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  qualityOptionSelected: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderColor: 'white',
  },
  qualityText: {
    fontSize: 16,
    color: 'white',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowRadius: 4,
  },
  qualityTextSelected: {
    fontWeight: 'bold',
  },
});
