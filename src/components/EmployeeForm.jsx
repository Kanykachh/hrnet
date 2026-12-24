import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addEmployee } from '../store/employeesSlice'
import { STATES } from '../data/states'
import { DEPARTMENTS } from '../data/departments'
import './EmployeeForm.scss'

const EMPTY_EMPLOYEE = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  startDate: '',
  street: '',
  city: '',
  state: '',
  zipCode: '',
  department: '',
}

/**
 * Formulaire de création d'un employé. Ajoute l'employé au store puis
 * prévient le parent.
 * @param {Object} props
 * @param {() => void} props.onEmployeeCreated - appelée après l'ajout (ouvre la modale)
 */
function EmployeeForm({ onEmployeeCreated }) {
  const [values, setValues] = useState(EMPTY_EMPLOYEE)
  const dispatch = useDispatch()

  // Un seul gestionnaire pour tous les champs : le "name" du champ donne la clé à modifier
  function handleChange(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    dispatch(addEmployee({ id: crypto.randomUUID(), ...values }))
    setValues(EMPTY_EMPLOYEE)
    onEmployeeCreated()
  }

  return (
    <form className="employee-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="first-name">First Name</label>
      <input
        type="text"
        id="first-name"
        name="firstName"
        autoComplete="given-name"
        value={values.firstName}
        onChange={handleChange}
      />

      <label htmlFor="last-name">Last Name</label>
      <input
        type="text"
        id="last-name"
        name="lastName"
        autoComplete="family-name"
        value={values.lastName}
        onChange={handleChange}
      />

      <label htmlFor="date-of-birth">Date of Birth</label>
      <input
        type="date"
        id="date-of-birth"
        name="dateOfBirth"
        value={values.dateOfBirth}
        onChange={handleChange}
      />

      <label htmlFor="start-date">Start Date</label>
      <input
        type="date"
        id="start-date"
        name="startDate"
        value={values.startDate}
        onChange={handleChange}
      />

      <fieldset className="employee-form-address">
        <legend>Address</legend>

        <label htmlFor="street">Street</label>
        <input
          type="text"
          id="street"
          name="street"
          autoComplete="address-line1"
          value={values.street}
          onChange={handleChange}
        />

        <label htmlFor="city">City</label>
        <input
          type="text"
          id="city"
          name="city"
          autoComplete="address-level2"
          value={values.city}
          onChange={handleChange}
        />

        <label htmlFor="state">State</label>
        <select id="state" name="state" value={values.state} onChange={handleChange}>
          <option value="">Select a state</option>
          {STATES.map((state) => (
            <option key={state.abbreviation} value={state.abbreviation}>
              {state.name}
            </option>
          ))}
        </select>

        {/* Texte et pas "number" : un code postal peut commencer par 0 (02108) */}
        <label htmlFor="zip-code">Zip Code</label>
        <input
          type="text"
          id="zip-code"
          name="zipCode"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
          value={values.zipCode}
          onChange={handleChange}
        />
      </fieldset>

      <label htmlFor="department">Department</label>
      <select
        id="department"
        name="department"
        value={values.department}
        onChange={handleChange}
      >
        <option value="">Select a department</option>
        {DEPARTMENTS.map((department) => (
          <option key={department} value={department}>
            {department}
          </option>
        ))}
      </select>

      <button type="submit" className="employee-form-button">
        Save
      </button>
    </form>
  )
}


export default EmployeeForm
