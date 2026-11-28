import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useState } from 'react'

import { GastosProps, CategoryFilter } from './src/types/utils/GastosProps'
import { initialExpenses } from './src/types/Gastos'

import Selector from './src/components/Selector'
import GastosCard from './src/components/Gastoscard'

const filterOptions = [
  { value: 'todas' as CategoryFilter, label: 'Todas' },
  { value: 'comida' as CategoryFilter, label: 'Comida' },
  { value: 'transporte' as CategoryFilter, label: 'Transporte' },
  { value: 'ocio' as CategoryFilter, label: 'Ocio' },
  { value: 'estudio' as CategoryFilter, label: 'Estudio' },
]

export default function App() {
  const [expenses, setExpenses] =
    useState<GastosProps[]>(initialExpenses)

  const [budget, setBudget] = useState<number>(1500)

  const [categoryFilter, setCategoryFilter] =
    useState<CategoryFilter>('todas')

  const togglePaid = (id: number) => {
    setExpenses((current) =>
      current.map((expense) =>
        expense.id === id
          ? { ...expense, paid: !expense.paid }
          : expense
      )
    )
  }

  const visibleExpenses =
    categoryFilter === 'todas'
      ? expenses
      : expenses.filter(
          (expense) => expense.category === categoryFilter
        )

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Mis gastos de la semana
      </Text>

      <Text>Presupuesto: L. {budget.toFixed(2)}</Text>

      <View style={styles.buttons}>
        <Pressable
          onPress={() =>
            setBudget((current) =>
              Math.max(500, current - 100)
            )
          }
          disabled={budget <= 500}
        >
          <Text>−100</Text>
        </Pressable>

        <Pressable
          onPress={() =>
            setBudget((current) =>
              Math.min(5000, current + 100)
            )
          }
          disabled={budget >= 5000}
        >
          <Text>+100</Text>
        </Pressable>
      </View>

      <Text style={styles.subtitle}>Filtrar por categoría</Text>

      <Selector
        options={filterOptions}
        selected={categoryFilter}
        onSelect={setCategoryFilter}
      />

      <View style={styles.list}>
        {visibleExpenses.map((expense, index) => (
          <GastosCard
            key={expense.id}
            expense={expense}
            index={index}
            onToggle={togglePaid}
            onDelete={() => {}}
          />
        ))}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },

  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },

  list: {
    marginTop: 20,
  },
})