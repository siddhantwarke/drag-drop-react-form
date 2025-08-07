import React from 'react'
import { FIELD_DEFINITIONS } from '../utils/fieldTypes'
import DraggableField from './DraggableField'

function FieldPalette() {
  return (
    <div className="field-palette w-64">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Form Fields</h3>
      
      <div className="space-y-2">
        <div className="text-sm font-medium text-gray-600 mb-2">Input Fields</div>
        {Object.entries(FIELD_DEFINITIONS)
          .filter(([_, def]) => ['text', 'email', 'number', 'textarea', 'date', 'file'].includes(def.type))
          .map(([type, definition]) => (
            <DraggableField
              key={type}
              fieldType={type}
              definition={definition}
            />
          ))}
        
        <div className="text-sm font-medium text-gray-600 mb-2 mt-4">Selection Fields</div>
        {Object.entries(FIELD_DEFINITIONS)
          .filter(([_, def]) => ['select', 'radio', 'checkbox'].includes(def.type))
          .map(([type, definition]) => (
            <DraggableField
              key={type}
              fieldType={type}
              definition={definition}
            />
          ))}
        
        <div className="text-sm font-medium text-gray-600 mb-2 mt-4">Layout Elements</div>
        {Object.entries(FIELD_DEFINITIONS)
          .filter(([_, def]) => ['heading', 'paragraph'].includes(def.type))
          .map(([type, definition]) => (
            <DraggableField
              key={type}
              fieldType={type}
              definition={definition}
            />
          ))}
      </div>
    </div>
  )
}

export default FieldPalette
