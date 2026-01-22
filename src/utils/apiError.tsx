const handleApiError = (error) => {
  let errorMessage = 'An unexpected error occurered'

  let errorType = 'unknown'
  if (error.response) {
    errorMessage = error?.response?.data?.message || `server error with status ${error.response.status}`
    errorType = 'server'
  }
  else if (error.request) {
    errorMessage = 'Network error,Check you network connection'
    errorType = 'server'
  } else {
    errorMessage = error?.message
    errorType = 'client'
  }
  return {
    formatedErrorMessage: errorMessage,
    errorType: errorType,
    originalError: { ...error }
  }
}
export default handleApiError;