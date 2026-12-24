import { getTodayIso } from './dates'

const ZIP_CODE_PATTERN = /^\d{5}$/

/**
 * Vérifie les champs du formulaire. Renvoie un objet { nomDuChamp: message }
 * vide si tout est correct. Les dates AAAA-MM-JJ se comparent comme du texte.
 * @param {Object} values - valeurs du formulaire (déjà sans espaces autour)
 * @returns {Object<string, string>}
 */
export function validateEmployee(values) {
  const errors = {}

  if (!values.firstName) errors.firstName = 'First name is required.'
  if (!values.lastName) errors.lastName = 'Last name is required.'

  if (!values.dateOfBirth) {
    errors.dateOfBirth = 'Date of birth is required.'
  } else if (values.dateOfBirth >= getTodayIso()) {
    errors.dateOfBirth = 'Date of birth must be in the past.'
  }

  if (!values.startDate) {
    errors.startDate = 'Start date is required.'
  } else if (values.dateOfBirth && values.startDate <= values.dateOfBirth) {
    errors.startDate = 'Start date must be after the date of birth.'
  }

  if (!values.street) errors.street = 'Street is required.'
  if (!values.city) errors.city = 'City is required.'
  if (!values.state) errors.state = 'Please select a state.'

  if (!ZIP_CODE_PATTERN.test(values.zipCode)) {
    errors.zipCode = 'Zip code must contain 5 digits.'
  }

  if (!values.department) errors.department = 'Please select a department.'

  return errors
}
