import { isBoolean, isString, cloneDeep } from "lodash-es"
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import i18n  from '@/i18n'
import es from 'dayjs/locale/es'
import en from 'dayjs/locale/en'

function getObjectProperty(object: any, property: string) {
  const props = property.split('.')
  let value = cloneDeep(object)
  
  for (const prop of props) {
    if (prop in value) {
      value = value[prop]
    } else {
      return undefined
    }
  }

  return value
}

function isValidEmail(email: string) {
  const emailRegex = new RegExp(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)
  return emailRegex.test(email)
}

function isValidDate(date: string | Date) {
  const dateObject = isString(date) ? new Date(date) : date as Date
  return !isNaN(dateObject.getTime());
}

function formatLocaleDate(date: Date, formatStr: string, locale: string) {
  const dateLocales = {'es': es, 'en': en} as {[key: string]: ILocale}
  const dateLocale = Object.prototype.hasOwnProperty.call(dateLocales, locale) ? dateLocales[locale] : dateLocales['en']
  dayjs.locale(dateLocale.name)
  return dayjs(date).format(formatStr)
}

function formatDate(date: Date, formatStr: string) {
  return formatLocaleDate(date, formatStr, i18n.global.locale.value)
}

function parseLocaleDate(dateStr: string, formatStr: string, locale: string) {
  const dateLocales = {'es': es, 'en': en} as {[key: string]: ILocale}
  const dateLocale = Object.prototype.hasOwnProperty.call(dateLocales, locale) ? dateLocales[locale] : dateLocales['en']
  dayjs.extend(customParseFormat)
  return dayjs(dateStr, formatStr, dateLocale.name).toDate()
}

function parseDate(dateStr: string, formatStr: string) {
  return parseLocaleDate(dateStr, formatStr, i18n.global.locale.value)
}

function formatToCurrency(numberStr: string) {
  // Convert point to comma only when it doesn't contain other commas
  const regexA = /^[^,]*$/;
  if (regexA.test(numberStr)) {
    numberStr = numberStr.replace('.', ',');
  }

  // Control entering just commas or whitespaces
  const regexB = /^[\s,]*$/;
  if(regexB.test(numberStr)) {
    numberStr = "0"
  }
  
  // Split the input value into integer and decimal parts
  const parts = numberStr.split(',');
  let integerPart = parts[0];
  let decimalPart = parts[1] || '';

  // Control entering zeros as integer
  if (integerPart.length > 1) {
    integerPart = integerPart.replace(/^0+/, "")
  }

  // Add point delimiter to represent thousands
  integerPart = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ".")

  // Limit the decimal part to two digits
  decimalPart = decimalPart.slice(0, 2);

  // Concatenate the integer and decimal parts
  if (decimalPart && decimalPart.length === 2) {
    numberStr =`${integerPart},${decimalPart} €`
  } else if (decimalPart && decimalPart.length === 1) {
    numberStr = `${integerPart},${decimalPart}0 €`
  } else {
    numberStr = `${integerPart},00 €`
  }

  return numberStr
}

function formatToPercentage(numberStr: string) {
  // Control entering just percentage or whitespaces
  const regexB = /^[%\s,]*$/;
  if(regexB.test(numberStr)) {
    numberStr = "0"
  }

  // Max number of digits
  if (numberStr[0] === "0") {
    numberStr = numberStr.slice(0, 1)
  } else{
    numberStr = numberStr.slice(0, 2)
  }
  numberStr = numberStr + " %"

  return numberStr
}

export { getObjectProperty, isValidDate, formatDate, parseDate, formatToCurrency, formatToPercentage, isValidEmail }