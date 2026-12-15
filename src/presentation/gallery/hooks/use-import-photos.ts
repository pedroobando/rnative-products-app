import { useState } from 'react';
import { Alert, Linking } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

import { savePhotoFile } from '@/helpers/camera';
import { tryCatch } from '@/utils/try-catch';

/**
 * Importa fotos del rollo del móvil a la carpeta privada de la app.
 * Llama a `onImported` cuando se ha guardado al menos una foto.
 */
export function useImportPhotos(onImported: () => void) {
  const [isImporting, setIsImporting] = useState(false);

  const importPhotos = async () => {
    if (isImporting) return;

    const [permission, permissionError] = await tryCatch(() =>
      ImagePicker.requestMediaLibraryPermissionsAsync(),
    );

    if (permissionError !== null) {
      console.error('Error pidiendo permiso de fotos:', permissionError);
      Alert.alert('Error', 'No se pudo acceder a tus fotos. Inténtalo de nuevo.');
      return;
    }

    if (!permission.granted) {
      // iOS no vuelve a mostrar el diálogo si se denegó: hay que abrir los ajustes.
      if (!permission.canAskAgain) {
        Alert.alert(
          'Permiso necesario',
          'Activa el acceso a tus fotos desde los ajustes de la aplicación.',
          [
            { text: 'Cancelar', style: 'cancel' },
            { text: 'Abrir ajustes', onPress: () => Linking.openSettings() },
          ],
        );
      }
      return;
    }

    setIsImporting(true);
    try {
      // Sin `allowsEditing` la foto original llega sin recortar ni comprimir (quality 1).
      const [result, pickerError] = await tryCatch(() =>
        ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsMultipleSelection: true,
          selectionLimit: 0,
          quality: 1,
        }),
      );

      if (pickerError !== null) {
        console.error('Error abriendo el selector de fotos:', pickerError);
        Alert.alert('Error', 'No se pudo abrir el selector de fotos.');
        return;
      }

      if (result.canceled) return;

      let saved = 0;
      for (const asset of result.assets) {
        const [, saveError] = await tryCatch(() => savePhotoFile(asset.uri));
        if (saveError !== null) console.error('Error importando la foto:', saveError);
        else saved += 1;
      }

      if (saved > 0) onImported();
      if (saved < result.assets.length) {
        Alert.alert('Error', `No se pudieron importar ${result.assets.length - saved} foto(s).`);
      }
    } finally {
      setIsImporting(false);
    }
  };

  return { importPhotos, isImporting };
}
