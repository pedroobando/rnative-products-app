import { CameraView } from 'expo-camera';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { useIsFocused, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  ASPECT_RATIO_OPTIONS,
  AspectRatioSelectButton,
  ChangeCameraButton,
  CloseButton,
  ConfirmPhotoButton,
  FlashButton,
  GalleryCamaraButton,
  ReturnCancelButton,
  TOP_BUTTON_OFFSET,
  TOP_BUTTON_SIDE_OFFSET,
  TOP_BUTTON_SIZE,
  TakePhotoCamButton,
  cameraButtonStyles,
  useCamera,
} from '@/presentation/camera';
import { ZoomablePhoto } from '@/presentation/gallery';
import { Spacing, ThemedText, ThemedView, useTheme } from '@/presentation/theme';

export default function CameraScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  // La pantalla sigue montada debajo de la galería: se pausa la vista previa al perder el foco
  // o al revisar una foto tomada.
  const isFocused = useIsFocused();
  const {
    permission,
    isPermanentlyDenied,
    onPermissionButtonPress,
    cameraRef,
    facing,
    isTaking,
    takePhoto,
    flipFacing,
    torchOn,
    toggleTorch,
    aspectRatio,
    setAspectRatio,
    pictureSize,
    selectedImage,
    discardPhoto,
    confirmPhoto,
    isSaving,
  } = useCamera();

  // Proporción de la vista previa: igual a la de la foto; null = pantalla completa.
  const previewRatio = ASPECT_RATIO_OPTIONS.find((o) => o.key === aspectRatio)?.ratio ?? null;
  const previewStyle = previewRatio ? { width: '100%' as const, aspectRatio: previewRatio } : styles.camera;

  if (!permission) {
    // Cargando permisos de cámara.
    return (
      <ThemedView style={styles.container}>
        <ActivityIndicator />
      </ThemedView>
    );
  }

  if (!permission.granted) {
    // Permiso de cámara no concedido todavía.
    return (
      <ThemedView style={[styles.container, styles.permissionContainer]}>
        <ThemedText type="subtitle">Permiso de cámara</ThemedText>
        <ThemedText themeColor="textSecondary" style={styles.message}>
          {isPermanentlyDenied
            ? 'El permiso de cámara fue denegado. Activalo desde los ajustes de la aplicación.'
            : 'La aplicación necesita acceso a la cámara.'}
        </ThemedText>
        <Pressable
          accessibilityRole="button"
          onPress={onPermissionButtonPress}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.backgroundSelected },
            pressed && cameraButtonStyles.buttonPressed,
          ]}
        >
          <ThemedText type="linkPrimaryBold">
            {isPermanentlyDenied ? 'Abrir ajustes' : 'Conceder permiso'}
          </ThemedText>
        </Pressable>
      </ThemedView>
    );
  }

  return (
    <View style={styles.container}>
      {/* La cámara no se desmonta al revisar una foto: así no se reinicia al volver al visor. */}
      <View style={styles.previewArea}>
        <CameraView
          ref={cameraRef}
          style={previewStyle}
          facing={facing}
          active={isFocused && !selectedImage}
          enableTorch={torchOn && facing === 'back'}
          pictureSize={pictureSize}
        />
      </View>

      {selectedImage ? (
        // ── Revisión: foto tomada, confirmar o repetir ──
        <View style={styles.reviewOverlay}>
          <View style={styles.previewArea}>
            <ZoomablePhoto uri={selectedImage} style={previewStyle} />
          </View>

          <ReturnCancelButton onPress={discardPhoto} />

          <View style={[styles.controls, { bottom: insets.bottom + Spacing.four }]}>
            <ConfirmPhotoButton onPress={confirmPhoto} disabled={isSaving} />
          </View>
        </View>
      ) : (
        // ── Visor: botones de la cámara ──
        <>
          <View style={[styles.qualityPosition, { top: insets.top + QUALITY_TOP_OFFSET }]}>
            <AspectRatioSelectButton value={aspectRatio} onChange={setAspectRatio} />
          </View>
          <View
            style={[
              styles.closePosition,
              { top: insets.top + TOP_BUTTON_OFFSET, left: insets.left + TOP_BUTTON_SIDE_OFFSET },
            ]}
          >
            <CloseButton onPress={() => router.back()} />
          </View>
          <View
            style={[
              styles.flashPosition,
              { top: insets.top + TOP_BUTTON_OFFSET, right: insets.right + TOP_BUTTON_SIDE_OFFSET },
            ]}
          >
            <FlashButton enabled={torchOn} onToggle={toggleTorch} disabled={facing === 'front'} />
          </View>
          <View style={[styles.controls, { bottom: insets.bottom + Spacing.four }]}>
            <GalleryCamaraButton onPress={() => router.push('/gallery')} />

            <TakePhotoCamButton onPress={takePhoto} disabled={isTaking} />

            <ChangeCameraButton onPress={flipFacing} />
          </View>
        </>
      )}
    </View>
  );
}

// Selector de proporción justo debajo de la fila de botones superiores.
const QUALITY_TOP_OFFSET = TOP_BUTTON_OFFSET + TOP_BUTTON_SIZE + Spacing.two;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  permissionContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    padding: Spacing.four,
  },
  message: {
    textAlign: 'center',
  },
  camera: {
    flex: 1,
  },
  previewArea: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#000000',
  },
  // Cubre la cámara con la revisión de la foto tomada.
  reviewOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: '#000000',
  },
  controls: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  button: {
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.four,
    borderRadius: Spacing.five,
  },
  qualityPosition: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  closePosition: {
    position: 'absolute',
  },
  flashPosition: {
    position: 'absolute',
  },
});
