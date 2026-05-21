export function validateBill(value){
    if(value === ''){
        return 'Bill amount Required'
    }
    const number =Number(value)
    if(isNaN(number)){
        return 'enter a valid number'
    }
    if(number<=0){
        return 'bill must be positive'
    }

    return ''
}

export function validatePeople(value){
    if( value ===''){
        return 'number of people is required'
    }
    const number=Number(value)

  if (!Number.isInteger(number)) {
    return 'Must be a whole number'
  }

  if (number < 1) {
    return 'Must be at least 1'
  }

  return ''

}
export function validateTip(value) {
  if (value === '') {
    return ''
  }

  const number = Number(value)

  if (isNaN(number)) {
    return 'Invalid percentage'
  }

  if (number < 0) {
    return 'Tip cannot be negative'
  }

  if (number > 100) {
    return 'Tip cannot exceed 100%'
  }

  return ''
}