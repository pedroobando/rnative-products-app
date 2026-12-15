import { StyleSheet } from 'react-native';

// Distancia vertical de los botones superiores al borde seguro (safe area).
export const TOP_BUTTON_OFFSET = 12;
// Distancia horizontal de los botones superiores al borde seguro (volver, cerrar, flash).
export const TOP_BUTTON_SIDE_OFFSET = 16;
// Tamaño único de todos los botones superiores (volver, cerrar, flash).
export const TOP_BUTTON_SIZE = 44;

// Estilos compartidos por los botones de la cámara.
export const cameraButtonStyles = StyleSheet.create({
  iconButton: {
    width: TOP_BUTTON_SIZE,
    height: TOP_BUTTON_SIZE,
    borderRadius: TOP_BUTTON_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  buttonActive: {
    backgroundColor: 'rgba(255, 204, 0, 0.25)',
  },
  buttonDisabled: {
    opacity: 0.35,
  },
  shutterOuter: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 3,
    borderColor: '#FF3B30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#FFFFFF',
  },
  confirmButton: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 3,
    borderColor: '#34C759',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  returnButton: {
    position: 'absolute',
    width: TOP_BUTTON_SIZE,
    height: TOP_BUTTON_SIZE,
    borderRadius: TOP_BUTTON_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.45)',
    zIndex: 10,
  },
  qualityBar: {
    flexDirection: 'row',
    gap: 4,
    padding: 4,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  qualityOption: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
  },
  qualityOptionSelected: {
    backgroundColor: '#FFFFFF',
  },
  qualityText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  qualityTextSelected: {
    color: '#000000',
  },
});
