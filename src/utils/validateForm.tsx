const validateData = (formData, errors, setErrors,type='register') => {
  //console.log(formData)
  let isValid = true
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const newError = { ...errors }

  if (!formData.email) {
    newError.email = 'Please provide a valid email'
    isValid = false
  } else if (!emailRegex.test(formData.email)) {
    newError.email = 'Your email is not valid.Please provide a valid email'
    isValid = false
  }
  if (!formData.password) {
    newError.password = 'Enter your password'
    isValid = false
  } else if (formData.password.length < 8) {
    newError.password = 'Password must have atleast 8 characters'
    isValid = false
  } else if (!/[A-Z]/.test(formData.password)) {
    newError.password = 'Password must contain atlease one uppercase character'
    isValid = false
  }

  if (type === 'register') {

    if (!formData.name.trim()) {
      newError.name = 'Please provide valid name'
      isValid = false
    } else if (formData.name.length < 2) {
      newError.name = 'Please provide valid name'
      isValid = false
    }
    if (!formData.username.trim()) {
      newError.username = 'Please provide valid username'
      isValid = false
    } else if (formData.username.length < 2) {
      newError.username = 'Please provide valid username'
      isValid = false
    }
    if (!formData.email) {
      newError.email = 'Please provide a valid email'
      isValid = false
    } else if (!emailRegex.test(formData.email)) {
      newError.email = 'Your email is not valid.Please provide a valid email'
      isValid = false
    }
    if (!formData.password) {
      newError.password = 'Enter your password'
      isValid = false
    } else if (formData.password.length < 8) {
      newError.password = 'Password must have atleast 8 characters'
      isValid = false
    } else if (!/[A-Z]/.test(formData.password)) {
      newError.password = 'Password must contain atlease one uppercase character'
      isValid = false
    }

    if (!formData.confirmPassword) {
      newError.confirmPassword = 'Enter your confirm password'
      isValid = false
    } else if (formData.password !== formData.confirmPassword) {
      newError.confirmPassword = 'Your password did not match with your password'
      isValid = false
    }
    const phoneRegex = /^\d{11}$/;
    if (!formData.phone) {
      newError.phone = 'Phone number is required';
      isValid = false;
    } else if (!phoneRegex.test(formData.phone)) {
      newError.phone = 'Please enter a valid 10-digit phone number';
      isValid = false;
    }
  }


  setErrors(newError)
  return isValid
}
export default validateData