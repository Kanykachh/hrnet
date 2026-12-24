import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addEmployee } from '../store/employeesSlice'
import { STATES } from '../data/states'
import { DEPARTMENTS } from '../data/departments'
import { validateEmployee } from '../utils/validation'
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

// id de chaque champ dans la page (sert aux labels, aux messages et au focus)
const FIELD_IDS = {
  firstName: 'first-name',
  lastName: 'last-name',
  dateOfBirth: 'date-of-birth',
  startDate: 'start-date',
  street: 'street',
  city: 'city',
  state: 'state',
  zipCode: 'zip-code',
  department: 'department',
}

/**
 * Enlève les espaces au début et à la fin de chaque valeur.
 * @param {Object} values
 * @returns {Object}
 */
function trimValues(values) {
  return Object.fromEntries(
    Object.entries(values).map(([key, value]) => [key, value.trim()]),
  )
}

/**
 * Message d'erreur sous un champ, relié au champ par son id.
 * @param {Object} props
 * @param {string} props.fieldName - clé du champ (firstName...)
 * @param {string} [props.message] - message à afficher, rien si vide
 */
function FieldError({ fieldName, message }) {
  if (!message) {
    return null
  }
  return (
    <p id={`${FIELD_IDS[fieldName]}-error`} className="employee-form-error">
      {message}
    </p>
  )
}

/**
 * Formulaire de création d'un employé. Ajoute l'employé au store puis
 * prévient le parent.
 * @param {Object} props
 * @param {() => void} props.onEmployeeCreated - appelée après l'ajout (ouvre la modale)
 */
function EmployeeForm({ onEmployeeCreated }) {
  const [values, setValues] = useState(EMPTY_EMPLOYEE)
  const [errors, setErrors] = useState({})
  const dispatch = useDispatch()

  // Attributs communs à chaque champ : valeur, gestionnaire et lien avec son message d'erreur
  function fieldProps(fieldName) {
    const hasError = Boolean(errors[fieldName])
    return {
      id: FIELD_IDS[fieldName],
      name: fieldName,
      value: values[fieldName],
      onChange: handleChange,
      'aria-invalid': hasError,
      'aria-describedby': hasError ? `${FIELD_IDS[fieldName]}-error` : undefined,
    }
  }

  // Un seul gestionnaire pour tous les champs : le "name" du champ donne la clé à modifier
  function handleChange(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const employee = trimValues(values)
    const newErrors = validateEmployee(employee)
    setErrors(newErrors)

    const invalidFields = Object.keys(newErrors)
    if (invalidFields.length > 0) {
      // On place le curseur sur le premier champ à corriger
      document.getElementById(FIELD_IDS[invalidFields[0]]).focus()
      return
    }

    dispatch(addEmployee({ id: crypto.randomUUID(), ...employee }))
    setValues(EMPTY_EMPLOYEE)
    onEmployeeCreated()
  }

  return (
    <form className="employee-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="first-name">First Name</label>
      <input
        type="text"
        {...fieldProps('firstName')}
        autoComplete="given-name"
      />
      <FieldError fieldName="firstName" message={errors.firstName} />

      <label htmlFor="last-name">Last Name</label>
      <input
        type="text"
        {...fieldProps('lastName')}
        autoComplete="family-name"
      />
      <FieldError fieldName="lastName" message={errors.lastName} />

      <label htmlFor="date-of-birth">Date of Birth</label>
      <input type="date" {...fieldProps('dateOfBirth')} />
      <FieldError fieldName="dateOfBirth" message={errors.dateOfBirth} />

      <label htmlFor="start-date">Start Date</label>
      <input type="date" {...fieldProps('startDate')} />
      <FieldError fieldName="startDate" message={errors.startDate} />

      <fieldset className="employee-form-address">
        <legend>Address</legend>

        <label htmlFor="street">Street</label>
        <input
          type="text"
          {...fieldProps('street')}
          autoComplete="address-line1"
        />
        <FieldError fieldName="street" message={errors.street} />

        <label htmlFor="city">City</label>
        <input
          type="text"
          {...fieldProps('city')}
          autoComplete="address-level2"
        />
        <FieldError fieldName="city" message={errors.city} />

        <label htmlFor="state">State</label>
        <select {...fieldProps('state')}>
          <option value="">Select a state</option>
          {STATES.map((state) => (
            <option key={state.abbreviation} value={state.abbreviation}>
              {state.name}
            </option>
          ))}
        </select>
        <FieldError fieldName="state" message={errors.state} />

        {/* Texte et pas "number" : un code postal peut commencer par 0 (02108) */}
        <label htmlFor="zip-code">Zip Code</label>
        <input
          type="text"
          {...fieldProps('zipCode')}
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
        />
        <FieldError fieldName="zipCode" message={errors.zipCode} />
      </fieldset>

      <label htmlFor="department">Department</label>
      <select {...fieldProps('department')}>
        <option value="">Select a department</option>
        {DEPARTMENTS.map((department) => (
          <option key={department} value={department}>
            {department}
          </option>
        ))}
      </select>
      <FieldError fieldName="department" message={errors.department} />

      <button type="submit" className="employee-form-button">
        Save
      </button>
    </form>
  )
}


export default EmployeeForm
