import { createSlice } from '@reduxjs/toolkit'
import { DEMO_EMPLOYEES } from '../data/demoEmployees'

// Le store remplace le localStorage de l'ancienne app. Il vit en mémoire :
// les employés ajoutés sont perdus au rechargement de la page.
const initialState = {
  list: DEMO_EMPLOYEES,
}

const employeesSlice = createSlice({
  name: 'employees',
  initialState,
  reducers: {
    addEmployee(state, action) {
      state.list.push(action.payload)
    },
  },
})

export const { addEmployee } = employeesSlice.actions

/** Sélecteur : la liste des employés. */
export const selectEmployees = (state) => state.employees.list

export default employeesSlice.reducer
