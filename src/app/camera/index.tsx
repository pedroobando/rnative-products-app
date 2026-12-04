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

// Verde del botón de confirmar la foto.
const CONFIRM_COLOR = '#22c55e';

// Orden de visualización: de arriba a abajo (HD primero).
const QUALITY_OPTIONS: { key: QualityLevel; label: string; value: number }[] = [
  { key: 'hd', label: 'Alta', value: 1 },
  { key: 'normal', label: 'Normal', value: 0.7 },
  { key: 'low', label: 'Baja', value: 0.3 },
];

export default function CameraScreen() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [quality, setQuality] = useState<QualityLevel>('normal');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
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
        <ThemedText type="default" style={styles.message}>
          Necesitamos permisos para utilizar la camara y la galeria
        </ThemedText>
        <ThemedView style={{ marginHorizontal: 30, marginTop: 10 }}>
          <ThemedButton title="Solicitar Permisos" onPress={onRequestPermission} />
        </ThemedView>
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

  if (selectedImage) {
    return (
      <ThemedView style={styles.container}>
        <Image source={{ uri: selectedImage }} style={styles.camera} />

        <ReturnCancelButton onPress={() => setSelectedImage(null)} />
        <View style={styles.confirmContainer}>
          <View style={styles.confirmRow}>
            <View style={styles.confirmSideSlot} />
            <ConfirImageButton onPress={onPictureAcepted} />
            <View style={styles.confirmSideSlot}>
              <RetakeImagenButton onPress={() => setSelectedImage(null)} />
            </View>
          </View>
        </View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} />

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

      <View style={styles.buttonContainer}>
        <GalleryButton />
        <ShutterButton onPress={onShutterButtonPress} />
        <FlipCameraButton onPress={flipCameraFacing} />
      </View>
    </ThemedView>
  );
}

// Custom Component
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
    <TouchableOpacity
      style={[
        styles.shutterButton,
        {
          borderColor: primary,
        },
      ]}
      onPress={onPress}
    ></TouchableOpacity>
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
      <SymbolView name={{ ios: 'xmark', android: 'close' }} size={38} tintColor={'white'} />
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
      style={[
        styles.shutterButton,
        {
          borderColor: CONFIRM_COLOR,
        },
      ]}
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
    paddingHorizontal: 16,
  },
  camera: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  qualityContainer: {
    position: 'absolute',
    // Encima de buttonContainer: bottom 30 + altura del obturador 68 + separación 16.
    bottom: 114,
    right: 32, // Mismo margen horizontal que buttonContainer.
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
  confirmContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  confirmRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 32,
  },
  confirmSideSlot: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 30,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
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
  sideButton: {
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shutterButton: {
    alignSelf: 'center',
    width: 68,
    height: 68,
    borderRadius: 32,
    backgroundColor: 'white',
    borderWidth: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
