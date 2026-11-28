import { Pressable, StyleSheet, Text, View } from 'react-native'
import { GastosProps } from '../types/utils/GastosProps'

type GastosCardProps = {
  expense: GastosProps
  index: number
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

const categoryLabels = {
  comida: 'Comida',
  transporte: 'Transporte',
  ocio: 'Ocio',
  estudio: 'Estudio',
}

const categoryColors = {
  comida: 'red',
  transporte: 'blue',
  ocio: 'gray',
  estudio: 'orange',
}

export default function GastosCard({
  expense,
  index,
  onToggle,
  onDelete,
}: GastosCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.info}>
        <Text style={styles.number}>{index + 1}.</Text>

        <View style={styles.details}>
          <Text style={styles.description}>
            {expense.description}
          </Text>

          <Text
            style={[
              styles.category,
              { color: categoryColors[expense.category] },
            ]}
          >
            {categoryLabels[expense.category]}
          </Text>

          <Text style={styles.amount}>
            L. {expense.amount.toFixed(2)}
          </Text>

          <Text
            style={[
              styles.status,
              { color: expense.paid ? 'green' : 'red' },
            ]}
          >
            {expense.paid ? 'Pagado' : 'Pendiente'}
          </Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Pressable
          style={styles.toggleButton}
          onPress={() => onToggle(expense.id)}
        >
          <Text style={styles.buttonText}>
            {expense.paid
              ? 'Marcar como pendiente'
              : 'Marcar como pagado'}
          </Text>
        </Pressable>

        <Pressable
          style={styles.deleteButton}
          onPress={() => onDelete(expense.id)}
        >
          <Text style={styles.deleteText}>
            Eliminar
          </Text>
        </Pressable>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 12,
  },

  info: {
    flexDirection: 'row',
  },

  number: {
    fontSize: 18,
    fontWeight: '700',
    marginRight: 12,
  },

  details: {
    flex: 1,
  },

  description: {
    fontSize: 17,
    fontWeight: '700',
  },

  category: {
    marginTop: 4,
    fontWeight: '600',
  },

  amount: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 5,
  },

  status: {
    marginTop: 3,
    fontWeight: '600',
  },

  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },

  toggleButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#EAF2F8',
    alignItems: 'center',
  },

  buttonText: {
    fontSize: 12,
    fontWeight: '600',
  },

  deleteButton: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#FDEDEC',
    alignItems: 'center',
  },

  deleteText: {
    color: 'red',
    fontWeight: '700',
  },
})