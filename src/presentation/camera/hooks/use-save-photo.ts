import { useRef, useState } from 'react';
import { Alert } from 'react-native';

import { savePhotoFile, type StoredPhoto } from '@/helpers/camera';
import { tryCatch } from '@/utils/try-catch';

/**
 * Guarda una foto en el directorio privado de la app (no en la galería del sistema).
 * Devuelve la foto guardada (con su ruta definitiva) o `null` si falla.
 */
export function useSavePhoto() {
  const [isSaving, setIsSaving] = useState(false);
  // Ref síncrona: evita guardar dos veces si se pulsa dos veces seguidas.
  const isSavingRef = useRef(false);

  const savePhoto = async (uri: string): Promise<StoredPhoto | null> => {
    if (isSavingRef.current) return null;

    isSavingRef.current = true;
    setIsSaving(true);

    try {
      const [stored, error] = await tryCatch(() => savePhotoFile(uri));

      if (error !== null) {
        console.error('Error guardando la foto:', error);
        Alert.alert('Error', 'No se pudo guardar la foto. Inténtalo de nuevo.');
        return null;
      }

      return stored;
    } finally {
      isSavingRef.current = false;
      setIsSaving(false);
    }
  };

  return { savePhoto, isSaving };
}
