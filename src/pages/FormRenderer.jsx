import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getForm, submitFormData } from '../utils/api'

function FormRenderer() {
  const { id } = useParams()
  const [formData, setFormData] = useState(null)
  const [formValues, setFormValues] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadForm()
  }, [id])

  const loadForm = async () => {
    try {
      const form = await getForm(id)
      setFormData(form)
      // Initialize form values
      const initialValues = {}
      form.fields.forEach(field => {
        if (field.type === 'checkbox') {
          initialValues[field.id] = false
        } else if (field.type === 'radio' || field.type === 'select') {
          initialValues[field.id] = ''
        } else {
          initialValues[field.id] = ''
        }
      })
      setFormValues(initialValues)
    } catch (error) {
      console.error('Error loading form:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (fieldId, value) => {
    setFormValues(prev => ({
      ...prev,
      [fieldId]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await submitFormData(id, formValues)
      setIsSubmitted(true)
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('Error submitting form')
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderField = (field) => {
    const { type, props } = field
    const value = formValues[field.id]

    switch (type) {
      case 'text':
      case 'email':
      case 'number':
      case 'date':
        return (
          <input
            type={type}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            placeholder={props.placeholder}
            min={props.min}
            max={props.max}
            required={props.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        )
      
      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            placeholder={props.placeholder}
            rows={props.rows || 4}
            required={props.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        )
      
      case 'select':
        return (
          <select
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={props.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Choose an option</option>
            {props.options?.map((option, index) => (
              <option key={index} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        )
      
      case 'radio':
        return (
          <div className="space-y-2">
            {props.options?.map((option, index) => (
              <label key={index} className="flex items-center">
                <input
                  type="radio"
                  name={field.id}
                  value={option.value}
                  checked={value === option.value}
                  onChange={(e) => handleInputChange(field.id, e.target.value)}
                  required={props.required}
                  className="mr-2"
                />
                {option.label}
              </label>
            ))}
          </div>
        )
      
      case 'checkbox':
        return (
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={value}
              onChange={(e) => handleInputChange(field.id, e.target.checked)}
              required={props.required}
              className="mr-2"
            />
            {props.label || field.label}
          </label>
        )
      
      case 'file':
        return (
          <input
            type="file"
            onChange={(e) => handleInputChange(field.id, e.target.files[0])}
            accept={props.accept}
            required={props.required}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        )
      
      case 'heading':
        const HeadingTag = props.level || 'h2'
        return (
          <HeadingTag className="font-bold text-gray-800 mb-2">
            {props.text}
          </HeadingTag>
        )
      
      case 'paragraph':
        return (
          <p className="text-gray-700 mb-2">
            {props.text}
          </p>
        )
      
      default:
        return <div>Unknown field type</div>
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading form...</p>
        </div>
      </div>
    )
  }

  if (!formData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Form not found</h1>
          <p className="text-gray-600">The form you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8 text-center">
          <div className="text-green-600 text-6xl mb-4">✓</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h1>
          <p className="text-gray-600">Your form has been submitted successfully.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{formData.title}</h1>
            {formData.description && (
              <p className="text-gray-600">{formData.description}</p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {formData.fields.map((field) => (
              <div key={field.id}>
                {field.type !== 'heading' && field.type !== 'paragraph' && (
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {field.label}
                    {field.props?.required && <span className="text-red-500 ml-1">*</span>}
                  </label>
                )}
                {renderField(field)}
              </div>
            ))}

            <div className="pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-4 py-2 text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Form'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default FormRenderer
