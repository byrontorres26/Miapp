import { GastosProps } from '../types/utils/GastosProps'

export const initialExpenses: GastosProps[] = [
  {
    id: 1,
    description: 'Almuerzo en cafetería',
    category: 'comida',
    amount: 120,
    paid: true,
  },
  {
    id: 2,
    description: 'Bus de la semana',
    category: 'transporte',
    amount: 150,
    paid: true,
  },
  {
    id: 3,
    description: 'Impresión de proyecto',
    category: 'estudio',
    amount: 85,
    paid: false,
  },
  {
    id: 4,
    description: 'Cine con amigos',
    category: 'ocio',
    amount: 180,
    paid: false,
  },
  {
    id: 5,
    description: 'Libro de cálculo',
    category: 'estudio',
    amount: 450,
    paid: false,
  },
  {
    id: 6,
    description: 'Taxi de regreso',
    category: 'transporte',
    amount: 90,
    paid: true,
  },
  {
    id: 7,
    description: 'Cena',
    category: 'comida',
    amount: 140,
    paid: false,
  },
  {
    id: 8,
    description: 'Suscripción de música',
    category: 'ocio',
    amount: 99,
    paid: true,
  },
]