import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useTheme } from '@/presentation/theme';

export interface ChipOption {
  value: string;
  label: string;
}

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  fullWidth?: boolean;
}

/** Chip individual, usado tanto por `ChipGroup` como de forma aislada. */
export const Chip = ({ label, selected, onPress, fullWidth }: ChipProps) => {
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

interface ChipGroupProps {
  options: ChipOption[];
  /** Valores seleccionados. En modo `multiple` puede contener más de uno. */
  selected: string[];
  onChange: (values: string[]) => void;
  /** Permite seleccionar varias opciones a la vez (por defecto es selección única). */
  multiple?: boolean;
  /** Distribuye las opciones en el ancho disponible (una por columna). */
  fullWidth?: boolean;
}

/** Grupo de chips con selección única o múltiple. */
export const ChipGroup = ({
  options,
  selected,
  onChange,
  multiple = false,
  fullWidth = false,
}: ChipGroupProps) => {
  const handlePress = (value: string) => {
    if (!multiple) {
      onChange(selected.includes(value) ? [] : [value]);
      return;
    }

    onChange(
      selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value],
    );
  };

  return (
    <View style={[styles.group, fullWidth && styles.groupFull]}>
      {options.map(({ value, label }) => (
        <Chip
          key={value}
          label={label}
          selected={selected.includes(value)}
          onPress={() => handlePress(value)}
          fullWidth={fullWidth}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  group: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  groupFull: {
    flexWrap: 'nowrap',
    justifyContent: 'space-between',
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
    minWidth: 0,
    paddingHorizontal: 0,
  },
  chipText: {
    fontFamily: 'KanitRegular',
    fontSize: 16,
  },
  pressed: {
    opacity: 0.8,
  },
});
