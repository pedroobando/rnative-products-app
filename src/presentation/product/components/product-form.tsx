import { zodResolver } from '@hookform/resolvers/zod';
import { SymbolView } from 'expo-symbols';
import { Controller, useForm } from 'react-hook-form';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { type IProduct, Gender, Size } from '@/core/product';
import { useCameraStore } from '@/presentation/camera';
import { ThemedButton, ThemedInput, useTheme } from '@/presentation/theme';

import { ChipGroup } from './chip-group';
import { ProductGallery } from './product-gallery';
import {
  productFormSchema,
  type ProductFormInput,
  type ProductFormValues,
} from '../schemas/product-form.schema';

export type { ProductFormValues };

interface ProductFormProps {
  /** Si se envía, el formulario se llena con sus datos (modo edición). Si no, está en blanco (modo nuevo). */
  initialProduct?: IProduct;
  /** URLs de imágenes guardadas que el usuario ha quitado (se ocultan hasta guardar). */
  removedImages?: string[];
  /** Quita una imagen (guardada o nueva) de la galería. */
  onRemoveImage?: (image: string) => void;
  onSubmit: (values: ProductFormValues) => void;
}

const SIZES: { value: Size; label: string }[] = [
  { value: Size.Xs, label: Size.Xs },
  { value: Size.S, label: Size.S },
  { value: Size.M, label: Size.M },
  { value: Size.L, label: Size.L },
  { value: Size.Xl, label: Size.Xl },
  { value: Size.Xxl, label: Size.Xxl },
];

const GENDERS: { value: Gender; label: string }[] = [
  { value: Gender.Kid, label: 'Kid' },
  { value: Gender.Men, label: 'Men' },
  { value: Gender.Women, label: 'Women' },
];

export const ProductForm = ({
  initialProduct,
  removedImages = [],
  onRemoveImage,
  onSubmit,
}: ProductFormProps) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  // Fotos nuevas tomadas en la cámara (añadidas con `confirmPhoto`), se muestran tras las del producto.
  const selectedImages = useCameraStore((state) => state.selectedImages);

  // El formulario se monta con una `key` por producto desde la pantalla, así que
  // los valores iniciales se toman una sola vez desde las props.
  const { control, handleSubmit } = useForm<ProductFormInput, unknown, ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    mode: 'onTouched',
    defaultValues: {
      title: initialProduct?.title ?? '',
      slug: initialProduct?.slug ?? '',
      description: initialProduct?.description ?? '',
      price: initialProduct ? String(initialProduct.price) : '',
      stock: initialProduct ? String(initialProduct.stock) : '',
      sizes: initialProduct?.sizes ?? [],
      gender: initialProduct?.gender ?? null,
    },
  });

  const inputContainer = [styles.input, { borderColor: theme.border }];

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 24 }]}
        keyboardShouldPersistTaps="handled"
      >
        <ProductGallery
          images={[
            ...(initialProduct?.images ?? []).filter((uri) => !removedImages.includes(uri)),
            ...selectedImages,
          ]}
          onRemove={onRemoveImage}
        />

        <View style={styles.form}>
          <Controller
            control={control}
            name="title"
            render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
              <ThemedInput
                placeholder="Título"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={error?.message}
                placeholderTextColor={theme.placeholder}
                containerStyle={inputContainer}
                style={styles.inputText}
              />
            )}
          />

          <Controller
            control={control}
            name="slug"
            render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
              <ThemedInput
                placeholder="Slug"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={error?.message}
                autoCapitalize="none"
                placeholderTextColor={theme.placeholder}
                containerStyle={inputContainer}
                style={styles.inputText}
              />
            )}
          />

          <Controller
            control={control}
            name="description"
            render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
              <ThemedInput
                placeholder="Descripción"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={error?.message}
                multiline
                textAlignVertical="top"
                placeholderTextColor={theme.placeholder}
                containerStyle={[styles.textArea, { borderColor: theme.border }]}
                style={styles.inputText}
              />
            )}
          />

          <View style={styles.row}>
            <Controller
              control={control}
              name="price"
              render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                <ThemedInput
                  placeholder="Precio"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={error?.message}
                  keyboardType="decimal-pad"
                  placeholderTextColor={theme.placeholder}
                  wrapperStyle={styles.flex}
                  containerStyle={inputContainer}
                  style={styles.inputText}
                />
              )}
            />

            <Controller
              control={control}
              name="stock"
              render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                <ThemedInput
                  placeholder="Stock"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  error={error?.message}
                  keyboardType="number-pad"
                  placeholderTextColor={theme.placeholder}
                  wrapperStyle={styles.flex}
                  containerStyle={inputContainer}
                  style={styles.inputText}
                />
              )}
            />
          </View>

          <Controller
            control={control}
            name="sizes"
            render={({ field: { onChange, value } }) => (
              <ChipGroup
                options={SIZES}
                selected={value}
                onChange={(values) => onChange(values as Size[])}
                multiple
                fullWidth
              />
            )}
          />

          <Controller
            control={control}
            name="gender"
            render={({ field: { onChange, value } }) => (
              <ChipGroup
                options={GENDERS}
                selected={value ? [value] : []}
                onChange={(values) => onChange((values[0] as Gender) ?? null)}
                fullWidth
              />
            )}
          />

          <ThemedButton
            title="Guardar"
            onPress={() => handleSubmit(onSubmit)()}
            style={styles.button}
            icon={
              <SymbolView
                name={{ ios: 'square.and.arrow.down', android: 'save', web: 'save' }}
                size={22}
                tintColor="#FFFFFF"
                weight="semibold"
              />
            }
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    paddingTop: 16,
    gap: 24,
  },
  form: {
    paddingHorizontal: 24,
    gap: 16,
  },
  input: {
    height: 56,
    borderRadius: 8,
    paddingHorizontal: 16,
  },
  textArea: {
    minHeight: 120,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    alignItems: 'flex-start',
  },
  inputText: {
    fontFamily: 'KanitRegular',
    fontSize: 16,
    paddingVertical: 0,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  button: {
    marginTop: 8,
  },
});
