import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Category } from '../types/utils/GastosProps'

type Summary = {
  totalSpent: number
  totalPending: number
  visibleTotal: number
  percentage: number
  progressWidth: number
  biggestCategory: {
    category: Category
    total: number
  }
  exceeded: number
}

type CardProps = {
  budget: number
  summary: Summary
  onDecrease: () => void
  onIncrease: () => void
}

const categoryLabels: Record<Category, string> = {
  comida: 'Comida',
  transporte: 'Transporte',
  ocio: 'Ocio',
  estudio: 'Estudio',
}

export default function SummaryCard({
  budget,
  summary,
  onDecrease,
  onIncrease,
}: CardProps) {
  const progressColor =
    summary.percentage < 70
      ? 'green'
      : summary.percentage <= 100
        ? 'orange'
        : 'red'

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resumen</Text>

      <Text>Total gastado: L. {summary.totalSpent.toFixed(2)}</Text>
      <Text>Total pendiente: L. {summary.totalPending.toFixed(2)}</Text>
      <Text>Total visible: L. {summary.visibleTotal.toFixed(2)}</Text>
      <Text>Presupuesto: L. {budget.toFixed(2)}</Text>

      <Text>
        Presupuesto usado: {summary.percentage.toFixed(1)}%
      </Text>

      <View style={styles.progressBackground}>
        <View
          style={{
            width: `${summary.progressWidth}%`,
            height: 10,
            backgroundColor: progressColor,
          }}
        />
      </View>

      {summary.exceeded > 0 && (
        <Text>
          Excedió el presupuesto por L.{' '}
          {summary.exceeded.toFixed(2)}
        </Text>
      )}

      <Text>
        Mayor gasto:{' '}
        {categoryLabels[summary.biggestCategory.category]} — L.{' '}
        {summary.biggestCategory.total.toFixed(2)}
      </Text>

      <View style={styles.buttons}>
        <Pressable
          onPress={onDecrease}
          disabled={budget <= 500}
        >
          <Text>−100</Text>
        </Pressable>

        <Pressable
          onPress={onIncrease}
          disabled={budget >= 5000}
        >
          <Text>+100</Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderRadius: 8,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  progressBackground: {
    height: 10,
    backgroundColor: '#ddd',
    marginVertical: 8,
  },

  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
})