import type { Person } from '@/model/person'
import { isValidEmail, isValidDate } from '@/util/utils'
import { isEmpty } from "lodash-es"
import i18n  from '@/i18n'

export const personValidator = {
  async validate(person: Person) {
    const errors: {[key: string]: Array<string>} = {}
  
    if (isEmpty(person.name?.trim())) {
      errors['name'] = ['El campo no puede estar vacío']
    }

    const email = person.email ? person.email.trim() : ''
    if (isEmpty(email)) {
      errors['email'] = ['El campo no puede estar vacío']
    } else if (!isValidEmail(email)) {
      errors['email'] = ['El email no es válido']
    }

    if (isEmpty(person.city?.trim())) {
      errors['city'] = ['El campo no puede estar vacío']
    }

    if (isEmpty(person.job?.trim())) {
      errors['jobData.job'] = ['El campo no puede estar vacío']
    }

    return errors;
  }
}