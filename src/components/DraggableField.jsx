import React from 'react'
import { useDrag } from 'react-dnd'

function DraggableField({ fieldType, definition }) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'field',
    item: { fieldType, definition },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }))

  return (
    <div
      ref={drag}
      className={`drag-item ${isDragging ? 'opacity-50' : 'opacity-100'}`}
    >
      <div className="flex items-center space-x-2">
        <span className="text-lg">{definition.icon}</span>
        <span className="text-sm font-medium text-gray-700">
          {definition.label}
        </span>
      </div>
    </div>
  )
}

export default DraggableField
