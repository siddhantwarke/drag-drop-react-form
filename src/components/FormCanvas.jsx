import React from 'react'
import { useDrop } from 'react-dnd'
import { v4 as uuidv4 } from 'uuid'
import FormField from './FormField'

function FormCanvas({ 
  fields, 
  onAddField, 
  onUpdateField, 
  onDeleteField, 
  selectedFieldId, 
  onSelectField 
}) {
  const [{ isOver, canDrop }, drop] = useDrop(() => ({
    accept: 'field',
    drop: (item) => {
      const newField = {
        id: uuidv4(),
        type: item.fieldType,
        label: item.definition.defaultProps.label || `New ${item.definition.label}`,
        props: { ...item.definition.defaultProps }
      }
      onAddField(newField)
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  }))

  const isActive = isOver && canDrop

  return (
    <div className="form-canvas">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Form Preview</h2>
          <p className="text-gray-600">Drag fields from the left panel to build your form</p>
        </div>

        <div
          ref={drop}
          className={`drop-zone ${isActive ? 'active' : ''}`}
        >
          {fields.length === 0 ? (
            <div className="text-center text-gray-500 py-16">
              <div className="text-4xl mb-4">📝</div>
              <p className="text-lg">Drop form fields here to start building your form</p>
              <p className="text-sm mt-2">Drag any field from the left panel</p>
            </div>
          ) : (
            <div className="space-y-4">
              {fields.map((field) => (
                <FormField
                  key={field.id}
                  field={field}
                  onUpdate={onUpdateField}
                  onDelete={onDeleteField}
                  isSelected={selectedFieldId === field.id}
                  onSelect={onSelectField}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FormCanvas
