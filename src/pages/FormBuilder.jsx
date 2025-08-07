import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import FieldPalette from '../components/FieldPalette'
import FormCanvas from '../components/FormCanvas'
import { saveForm, getForm } from '../utils/api'

function FormBuilder() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: 'Untitled Form',
    description: '',
    fields: []
  })
  const [selectedFieldId, setSelectedFieldId] = useState(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (id) {
      loadForm(id)
    }
  }, [id])

  const loadForm = async (formId) => {
    try {
      const form = await getForm(formId)
      setFormData(form)
    } catch (error) {
      console.error('Error loading form:', error)
    }
  }

  const handleAddField = (field) => {
    setFormData(prev => ({
      ...prev,
      fields: [...prev.fields, field]
    }))
    setSelectedFieldId(field.id)
  }

  const handleUpdateField = (fieldId, updatedField) => {
    setFormData(prev => ({
      ...prev,
      fields: prev.fields.map(field => 
        field.id === fieldId ? updatedField : field
      )
    }))
  }

  const handleDeleteField = (fieldId) => {
    setFormData(prev => ({
      ...prev,
      fields: prev.fields.filter(field => field.id !== fieldId)
    }))
    if (selectedFieldId === fieldId) {
      setSelectedFieldId(null)
    }
  }

  const handleSaveForm = async () => {
    setIsSaving(true)
    try {
      const savedForm = await saveForm(formData)
      if (!id) {
        navigate(`/builder/${savedForm.id}`)
      }
      alert('Form saved successfully!')
    } catch (error) {
      console.error('Error saving form:', error)
      alert('Error saving form')
    } finally {
      setIsSaving(false)
    }
  }

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(formData, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${formData.title.replace(/\s+/g, '_')}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const getFormURL = () => {
    if (id) {
      return `${window.location.origin}/form/${id}`
    }
    return 'Save the form first to get a shareable URL'
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <FieldPalette />
      
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-md">
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="text-xl font-semibold border-none outline-none bg-transparent w-full"
                placeholder="Form Title"
              />
              <input
                type="text"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                className="text-gray-600 border-none outline-none bg-transparent w-full mt-1"
                placeholder="Form description (optional)"
              />
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={handleExportJSON}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Export JSON
              </button>
              <button
                onClick={handleSaveForm}
                disabled={isSaving}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                {isSaving ? 'Saving...' : 'Save Form'}
              </button>
            </div>
          </div>
          
          {id && (
            <div className="mt-2 text-sm text-gray-600">
              <span className="font-medium">Shareable URL:</span>
              <div className="flex items-center mt-1">
                <input
                  type="text"
                  value={getFormURL()}
                  readOnly
                  className="flex-1 px-2 py-1 text-sm border rounded mr-2 bg-gray-50"
                />
                <button
                  onClick={() => navigator.clipboard.writeText(getFormURL())}
                  className="px-2 py-1 text-sm text-blue-600 hover:text-blue-800"
                >
                  Copy
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Form Builder Area */}
        <FormCanvas
          fields={formData.fields}
          onAddField={handleAddField}
          onUpdateField={handleUpdateField}
          onDeleteField={handleDeleteField}
          selectedFieldId={selectedFieldId}
          onSelectField={setSelectedFieldId}
        />
      </div>
    </div>
  )
}

export default FormBuilder
