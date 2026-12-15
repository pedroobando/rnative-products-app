import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  ReturnCancelButton,
  TOP_BUTTON_OFFSET,
  TOP_BUTTON_SIDE_OFFSET,
  TOP_BUTTON_SIZE,
} from '@/presentation/camera';
import {
  ImportPhotosButton,
  PhotoGrid,
  PhotoViewer,
  useGallery,
  useImportPhotos,
} from '@/presentation/gallery';
import { Spacing, ThemedText, ThemedView } from '@/presentation/theme';
import type { StoredPhoto } from '@/helpers/camera';

export default function GalleryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { photos, deletePhoto, reload } = useGallery();
  const { importPhotos, isImporting } = useImportPhotos(reload);
  // Índice de la foto abierta en el visor; `null` = visor cerrado.
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);

  // Si no quedan fotos tras borrar, la galería cierra el visor (el índice del visor sólo lo ajusta PhotoViewer).
  const handleDelete = (photo: StoredPhoto) => {
    const deleted = deletePhoto(photo);
    if (deleted && photos.length === 1) setViewerIndex(null);
    return deleted;
  };

  const importButton = (
    <ImportPhotosButton
      onPress={importPhotos}
      disabled={isImporting}
      top={insets.top + TOP_BUTTON_OFFSET}
      right={insets.right + TOP_BUTTON_SIDE_OFFSET}
    />
  );

  if (photos.length === 0) {
    return (
      <ThemedView style={styles.empty}>
        <ThemedText themeColor="textSecondary">Todavía no hay fotos.</ThemedText>
        <ReturnCancelButton onPress={() => router.back()} />
        {importButton}
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <PhotoGrid
        photos={photos}
        onPressPhoto={setViewerIndex}
        contentPaddingTop={insets.top + TOP_BUTTON_OFFSET + TOP_BUTTON_SIZE + Spacing.two}
      />

      <ReturnCancelButton onPress={() => router.back()} />
      {importButton}

      {viewerIndex !== null && (
        <PhotoViewer
          photos={photos}
          initialIndex={viewerIndex}
          onClose={() => setViewerIndex(null)}
          onDelete={handleDelete}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
