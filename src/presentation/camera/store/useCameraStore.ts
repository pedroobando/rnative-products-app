import { create } from 'zustand';

interface TemporalCameraStoreState {
  selectedImages: string[];

  addSelectedImage: (image: string) => void;
  removeSelectedImage: (image: string) => void;
  clearImages: () => void;
}

export const useCameraStore = create<TemporalCameraStoreState>()((set) => ({
  selectedImages: [],

  addSelectedImage: (image) => {
    // Evita duplicados: la URI se usa como `key` en la galería del producto.
    set((state) =>
      state.selectedImages.includes(image)
        ? state
        : { selectedImages: [...state.selectedImages, image] },
    );
  },

  removeSelectedImage: (image) => {
    set((state) => ({
      selectedImages: state.selectedImages.filter((uri) => uri !== image),
    }));
  },

  clearImages: () => set({ selectedImages: [] }),
}));
