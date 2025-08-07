import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getAllForms, deleteForm } from '../utils/api'

function FormList() {
  const [forms, setForms] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadForms()
  }, [])

  const loadForms = async () => {
    try {
      const formsList = await getAllForms()
      setForms(formsList)
    } catch (error) {
      console.error('Error loading forms:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteForm = async (formId) => {
    if (window.confirm('Are you sure you want to delete this form?')) {
      try {
        await deleteForm(formId)
        setForms(forms.filter(form => form.id !== formId))
      } catch (error) {
        console.error('Error deleting form:', error)
        alert('Error deleting form')
      }
    }
  }

  const copyFormURL = (formId) => {
    const url = `${window.location.origin}/form/${formId}`
    navigator.clipboard.writeText(url)
    alert('Form URL copied to clipboard!')
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading forms...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Your Forms</h1>
          <p className="mt-2 text-gray-600">Manage and share your dynamic forms</p>
        </div>
        <Link
          to="/builder"
          className="px-4 py-2 text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Create New Form
        </Link>
      </div>

      {forms.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">No forms yet</h2>
          <p className="text-gray-600 mb-6">Create your first dynamic form to get started</p>
          <Link
            to="/builder"
            className="inline-flex items-center px-4 py-2 text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700"
          >
            Create Your First Form
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {forms.map((form) => (
            <div key={form.id} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{form.title}</h3>
                {form.description && (
                  <p className="text-gray-600 text-sm mb-4">{form.description}</p>
                )}
                
                <div className="text-sm text-gray-500 mb-4">
                  <p>{form.fields?.length || 0} fields</p>
                  <p>Created: {new Date(form.createdAt).toLocaleDateString()}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex space-x-2">
                    <Link
                      to={`/builder/${form.id}`}
                      className="flex-1 px-3 py-2 text-sm text-center text-blue-600 border border-blue-600 rounded hover:bg-blue-50"
                    >
                      Edit
                    </Link>
                    <Link
                      to={`/form/${form.id}`}
                      className="flex-1 px-3 py-2 text-sm text-center text-white bg-blue-600 rounded hover:bg-blue-700"
                    >
                      Preview
                    </Link>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => copyFormURL(form.id)}
                      className="flex-1 px-3 py-2 text-sm text-gray-600 border border-gray-300 rounded hover:bg-gray-50"
                    >
                      Copy URL
                    </button>
                    <button
                      onClick={() => handleDeleteForm(form.id)}
                      className="flex-1 px-3 py-2 text-sm text-red-600 border border-red-300 rounded hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FormList
