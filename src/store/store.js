import { configureStore } from '@reduxjs/toolkit'
import employeesReducer from './employeesSlice'

/** Store Redux de l'application. */
export const store = configureStore({
  reducer: {
    employees: employeesReducer,
  },
})
