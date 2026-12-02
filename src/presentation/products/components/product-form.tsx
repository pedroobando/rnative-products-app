import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { type IProduct, Gender, Size } from '@/core/product';
import { ThemedButton, ThemedInput, useTheme } from '@/presentation/theme';

import { ProductGallery } from './product-gallery';

export interface ProductFormValues {
  title: string;
  slug: string;
  description: string;
  price: number;
  stock: number;
  sizes: Size[];
  gender: Gender | null;
}

interface ProductFormProps {
  /** Si se envía, el formulario se llena con sus datos (modo edición). Si no, está en blanco (modo nuevo). */
  initialProduct?: IProduct;
  onSubmit: (values: ProductFormValues) => void;
}

const SIZES: Size[] = [Size.Xs, Size.S, Size.M, Size.L, Size.Xl, Size.Xxl];
const GENDERS: { value: Gender; label: string }[] = [
  { value: Gender.Kid, label: 'Kid' },
  { value: Gender.Men, label: 'Men' },
  { value: Gender.Women, label: 'Women' },
];

export const ProductForm = ({ initialProduct, onSubmit }: ProductFormProps) => {
  const theme = useTheme();
  const insets = useSafeAreaInsets();

  // El formulario se monta con una `key` por producto desde la pantalla, así que
  // los valores iniciales se toman una sola vez desde las props.
  const [form, setForm] = useState({
    title: initialProduct?.title ?? '',
    slug: initialProduct?.slug ?? '',
    description: initialProduct?.description ?? '',
    price: initialProduct ? String(initialProduct.price) : '',
    stock: initialProduct ? String(initialProduct.stock) : '',
    sizes: initialProduct?.sizes ?? ([] as Size[]),
    gender: initialProduct?.gender ?? (null as Gender | null),
  });

  const updateField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const toggleSize = (size: Size) =>
    setForm((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));

  const handleSave = () => {
    const price = Number(form.price);
    const stock = Number(form.stock);

    if (!form.title.trim() || !form.slug.trim()) {
      Alert.alert('Campos requeridos', 'El título y el slug son obligatorios.');
      return;
    }

    if (form.price.trim() === '' || Number.isNaN(price) || price < 0) {
      Alert.alert('Precio inválido', 'Ingresa un precio numérico válido.');
      return;
    }

    if (form.stock.trim() === '' || Number.isNaN(stock) || stock < 0) {
      Alert.alert('Stock inválido', 'Ingresa un stock numérico válido.');
      return;
    }

    onSubmit({
      title: form.title.trim(),
      slug: form.slug.trim(),
      description: form.description.trim(),
      price,
      stock,
      sizes: form.sizes,
      gender: form.gender,
    });
  };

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
        <ProductGallery images={initialProduct?.images ?? []} />

        <View style={styles.form}>
          <ThemedInput
            placeholder="Título"
            value={form.title}
            onChangeText={(value) => updateField('title', value)}
            placeholderTextColor={theme.placeholder}
            containerStyle={inputContainer}
            style={styles.inputText}
          />

          <ThemedInput
            placeholder="Slug"
            value={form.slug}
            onChangeText={(value) => updateField('slug', value)}
            autoCapitalize="none"
            placeholderTextColor={theme.placeholder}
            containerStyle={inputContainer}
            style={styles.inputText}
          />

          <ThemedInput
            placeholder="Descripción"
            value={form.description}
            onChangeText={(value) => updateField('description', value)}
            multiline
            textAlignVertical="top"
            placeholderTextColor={theme.placeholder}
            containerStyle={[styles.textArea, { borderColor: theme.border }]}
            style={styles.inputText}
          />

          <View style={styles.row}>
            <ThemedInput
              placeholder="Precio"
              value={form.price}
              onChangeText={(value) => updateField('price', value)}
              keyboardType="decimal-pad"
              placeholderTextColor={theme.placeholder}
              containerStyle={[styles.flex, inputContainer]}
              style={styles.inputText}
            />

            <ThemedInput
              placeholder="Stock"
              value={form.stock}
              onChangeText={(value) => updateField('stock', value)}
              keyboardType="number-pad"
              placeholderTextColor={theme.placeholder}
              containerStyle={[styles.flex, inputContainer]}
              style={styles.inputText}
            />
          </View>

          <View style={styles.chips}>
            {SIZES.map((size) => {
              const selected = form.sizes.includes(size);
              return (
                <Chip
                  key={size}
                  label={size}
                  selected={selected}
                  onPress={() => toggleSize(size)}
                />
              );
            })}
          </View>

          <View style={styles.genderRow}>
            {GENDERS.map(({ value, label }) => (
              <Chip
                key={value}
                label={label}
                selected={form.gender === value}
                onPress={() => updateField('gender', value)}
                fullWidth
              />
            ))}
          </View>

          <ThemedButton
            title="Guardar"
            onPress={handleSave}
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

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  fullWidth?: boolean;
}

const Chip = ({ label, selected, onPress, fullWidth }: ChipProps) => {
  const theme = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [
        styles.chip,
        fullWidth && styles.chipFull,
        selected && { backgroundColor: theme.primary },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.chipText, { color: selected ? '#FFFFFF' : theme.text }]}>{label}</Text>
    </Pressable>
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
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  genderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  chip: {
    height: 44,
    minWidth: 52,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipFull: {
    flex: 1,
  },
  chipText: {
    fontFamily: 'KanitRegular',
    fontSize: 16,
  },
  pressed: {
    opacity: 0.8,
  },
  button: {
    marginTop: 8,
  },
});
