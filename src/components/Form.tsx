import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native'
import { Category } from '../types/utils/GastosProps'
import CategorySelector from './Selector'

type FormProps = {
  description: string
  amount: string
  category: Category
  descriptionError: string
  amountError: string
  canAdd: boolean
  onDescriptionChange: (value: string) => void
  onAmountChange: (value: string) => void
  onCategoryChange: (value: Category) => void
  onAdd: () => void
}

const categories: {
  value: Category
  label: string
}[] = [
    { value: 'comida', label: 'Comida' },
    { value: 'transporte', label: 'Transporte' },
    { value: 'ocio', label: 'Ocio' },
    { value: 'estudio', label: 'Estudio' },
  ]

export default function Form({
  description,
  amount,
  category,
  descriptionError,
  amountError,
  canAdd,
  onDescriptionChange,
  onAmountChange,
  onCategoryChange,
  onAdd,
}: FormProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Agregar gasto</Text>

      <Text>Descripción</Text>

      <TextInput
        style={styles.input}
        value={description}
        onChangeText={onDescriptionChange}
        placeholder="Ej. Almuerzo"
      />

      {descriptionError !== '' && (
        <Text style={styles.error}>
          {descriptionError}
        </Text>
      )}

      <Text>Monto</Text>

      <TextInput
        style={styles.input}
        value={amount}
        onChangeText={onAmountChange}
        placeholder="Ej. 120.00"
        keyboardType="decimal-pad"
      />

      {amountError !== '' && (
        <Text style={styles.error}>
          {amountError}
        </Text>
      )}

      <Text>Categoría</Text>

      <CategorySelector
        options={categories}
        selected={category}
        onSelect={(value) => {
          if (value !== 'todas') {
            onCategoryChange(value)
          }
        }}
      />

      <Pressable
        style={[styles.button, !canAdd && styles.disabled]}
        onPress={onAdd}
        disabled={!canAdd}
      >
        <Text style={styles.buttonText}>
          Agregar gasto
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 8,
    marginTop: 10,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: '#gray',
    padding: 10,
    marginTop: 5,
    marginBottom: 5,
    borderRadius: 5,
  },

  error: {
    color: 'red',
    marginBottom: 8,
  },

  button: {
    backgroundColor: 'white',
    padding: 12,
    alignItems: 'center',
    marginTop: 15,
    borderRadius: 5,
  },

  disabled: {
    opacity: 0.4,
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
})