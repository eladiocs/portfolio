import type { Person } from '@/model/person'
import { isValidEmail, isValidDate } from '@/util/utils'
import { isEmpty } from "lodash-es"
import type { Language } from '@/model/language'

export const personValidator = {
  async validate(person: Person, language: Language = 'es') {
    const errors: {[key: string]: Array<string>} = {}
    const emptyFieldMessage = language === 'en' ? 'This field is required' : 'El campo no puede estar vacío'
  
    if (isEmpty(person.name?.trim())) {
      errors['name'] = [emptyFieldMessage]
    }

    const email = person.email ? person.email.trim() : ''
    if (isEmpty(email)) {
      errors['email'] = [emptyFieldMessage]
    } else if (!isValidEmail(email)) {
      errors['email'] = [language === 'en' ? 'Please enter a valid email address' : 'El email no es válido']
    }

    if (isEmpty(person.city?.trim())) {
      errors['city'] = [emptyFieldMessage]
    }

    if (isEmpty(person.job?.trim())) {
      errors['jobData.job'] = [emptyFieldMessage]
    }

    return errors;
  }
}