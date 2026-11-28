import { Pressable, StyleSheet, Text, View } from 'react-native'
import { CategoryFilter } from '../types/utils/GastosProps'

type CategoryOption = {
  value: CategoryFilter
  label: string
}

type SelectorProps = {
  options: CategoryOption[]
  selected: CategoryFilter
  onSelect: (value: CategoryFilter) => void
}

export default function Selector({
  options,
  selected,
  onSelect,
}: SelectorProps) {
  return (
    <View style={styles.container}>
      {options.map((option) => (
        <Pressable
          key={option.value}
          onPress={() => onSelect(option.value)}
          style={[
            styles.button,
            selected === option.value && styles.active,
          ]}
        >
          <Text
            style={[
              styles.text,
              selected === option.value && styles.activeText,
            ]}
          >
            {option.label}
          </Text>
        </Pressable>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  button: {
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: 20,
    backgroundColor: '#E8E8E8',
  },

  active: {
    backgroundColor: '#222222',
  },

  text: {
    color: '#333333',
  },

  activeText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
})