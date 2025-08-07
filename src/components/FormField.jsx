import React, { useState } from 'react'

function FormField({ field, onUpdate, onDelete, isSelected, onSelect }) {
  const [isEditing, setIsEditing] = useState(false)

  const handleLabelChange = (e) => {
    onUpdate(field.id, { ...field, label: e.target.value })
  }

  const handlePropsChange = (key, value) => {
    onUpdate(field.id, { 
      ...field, 
      props: { ...field.props, [key]: value }
    })
  }

  const handleOptionsChange = (options) => {
    onUpdate(field.id, { 
      ...field, 
      props: { ...field.props, options }
    })
  }

  const renderField = () => {
    const { type, props } = field

    switch (type) {
      case 'text':
      case 'email':
      case 'number':
      case 'date':
        return (
          <input
            type={type}
            placeholder={props.placeholder}
            min={props.min}
            max={props.max}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled
          />
        )
      
      case 'textarea':
        return (
          <textarea
            placeholder={props.placeholder}
            rows={props.rows || 4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled
          />
        )
      
      case 'select':
        return (
          <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" disabled>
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
                  className="mr-2"
                  disabled
                />
                {option.label}
              </label>
            ))}
          </div>
        )
      
      case 'checkbox':
        return (
          <label className="flex items-center">
            <input type="checkbox" className="mr-2" disabled />
            {props.label || field.label}
          </label>
        )
      
      case 'file':
        return (
          <input
            type="file"
            accept={props.accept}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            disabled
          />
        )
      
      case 'heading':
        const HeadingTag = props.level || 'h2'
        return (
          <HeadingTag className="font-bold text-gray-800">
            {props.text}
          </HeadingTag>
        )
      
      case 'paragraph':
        return (
          <p className="text-gray-700">
            {props.text}
          </p>
        )
      
      default:
        return <div>Unknown field type</div>
    }
  }

  return (
    <div 
      className={`form-field ${isSelected ? 'ring-2 ring-blue-500' : ''} cursor-pointer`}
      onClick={() => onSelect(field.id)}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          {field.type !== 'heading' && field.type !== 'paragraph' && (
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {field.label}
              {field.props?.required && <span className="text-red-500 ml-1">*</span>}
            </label>
          )}
          {renderField()}
        </div>
        
        <div className="flex space-x-1 ml-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsEditing(!isEditing)
            }}
            className="text-blue-600 hover:text-blue-800"
          >
            ✏️
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              onDelete(field.id)
            }}
            className="text-red-600 hover:text-red-800"
          >
            🗑️
          </button>
        </div>
      </div>

      {isEditing && (
        <div className="mt-4 p-3 bg-gray-50 rounded border">
          <h4 className="font-medium mb-2">Field Properties</h4>
          
          {field.type !== 'heading' && field.type !== 'paragraph' && (
            <div className="mb-2">
              <label className="block text-xs font-medium text-gray-600">Label</label>
              <input
                type="text"
                value={field.label}
                onChange={handleLabelChange}
                className="w-full px-2 py-1 text-sm border rounded"
              />
            </div>
          )}

          {(field.type === 'text' || field.type === 'email' || field.type === 'textarea') && (
            <div className="mb-2">
              <label className="block text-xs font-medium text-gray-600">Placeholder</label>
              <input
                type="text"
                value={field.props.placeholder || ''}
                onChange={(e) => handlePropsChange('placeholder', e.target.value)}
                className="w-full px-2 py-1 text-sm border rounded"
              />
            </div>
          )}

          {field.type === 'number' && (
            <>
              <div className="mb-2">
                <label className="block text-xs font-medium text-gray-600">Min Value</label>
                <input
                  type="number"
                  value={field.props.min || ''}
                  onChange={(e) => handlePropsChange('min', e.target.value)}
                  className="w-full px-2 py-1 text-sm border rounded"
                />
              </div>
              <div className="mb-2">
                <label className="block text-xs font-medium text-gray-600">Max Value</label>
                <input
                  type="number"
                  value={field.props.max || ''}
                  onChange={(e) => handlePropsChange('max', e.target.value)}
                  className="w-full px-2 py-1 text-sm border rounded"
                />
              </div>
            </>
          )}

          {(field.type === 'select' || field.type === 'radio') && (
            <div className="mb-2">
              <label className="block text-xs font-medium text-gray-600">Options</label>
              {field.props.options?.map((option, index) => (
                <div key={index} className="flex gap-2 mb-1">
                  <input
                    type="text"
                    value={option.value}
                    placeholder="Value"
                    onChange={(e) => {
                      const newOptions = [...field.props.options]
                      newOptions[index] = { ...option, value: e.target.value }
                      handleOptionsChange(newOptions)
                    }}
                    className="flex-1 px-2 py-1 text-sm border rounded"
                  />
                  <input
                    type="text"
                    value={option.label}
                    placeholder="Label"
                    onChange={(e) => {
                      const newOptions = [...field.props.options]
                      newOptions[index] = { ...option, label: e.target.value }
                      handleOptionsChange(newOptions)
                    }}
                    className="flex-1 px-2 py-1 text-sm border rounded"
                  />
                  <button
                    onClick={() => {
                      const newOptions = field.props.options.filter((_, i) => i !== index)
                      handleOptionsChange(newOptions)
                    }}
                    className="text-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                onClick={() => {
                  const newOptions = [...(field.props.options || []), { value: '', label: '' }]
                  handleOptionsChange(newOptions)
                }}
                className="text-blue-600 text-sm"
              >
                + Add Option
              </button>
            </div>
          )}

          {(field.type === 'heading' || field.type === 'paragraph') && (
            <div className="mb-2">
              <label className="block text-xs font-medium text-gray-600">Text</label>
              <input
                type="text"
                value={field.props.text || ''}
                onChange={(e) => handlePropsChange('text', e.target.value)}
                className="w-full px-2 py-1 text-sm border rounded"
              />
            </div>
          )}

          {field.type !== 'heading' && field.type !== 'paragraph' && (
            <div className="mb-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={field.props.required || false}
                  onChange={(e) => handlePropsChange('required', e.target.checked)}
                  className="mr-2"
                />
                <span className="text-xs font-medium text-gray-600">Required</span>
              </label>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default FormField
