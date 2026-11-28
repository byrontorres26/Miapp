import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { useState } from 'react'

import { GastosProps } from './src/types/utils/GastosProps'

export default function App() {
  const [expenses, setExpenses] = useState<GastosProps[]>([])
  const [budget, setBudget] = useState<number>(1500)

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Mis gastos de la semana
      </Text>

      <Text>
        Presupuesto: L. {budget.toFixed(2)}
      </Text>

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

  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
})