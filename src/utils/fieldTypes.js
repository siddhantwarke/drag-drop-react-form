export const FIELD_TYPES = {
  TEXT: 'text',
  EMAIL: 'email',
  NUMBER: 'number',
  TEXTAREA: 'textarea',
  SELECT: 'select',
  RADIO: 'radio',
  CHECKBOX: 'checkbox',
  DATE: 'date',
  FILE: 'file',
  HEADING: 'heading',
  PARAGRAPH: 'paragraph'
}

export const FIELD_DEFINITIONS = {
  [FIELD_TYPES.TEXT]: {
    type: FIELD_TYPES.TEXT,
    label: 'Text Input',
    icon: '📝',
    defaultProps: {
      label: 'Text Field',
      placeholder: 'Enter text...',
      required: false
    }
  },
  [FIELD_TYPES.EMAIL]: {
    type: FIELD_TYPES.EMAIL,
    label: 'Email Input',
    icon: '📧',
    defaultProps: {
      label: 'Email Field',
      placeholder: 'Enter email...',
      required: false
    }
  },
  [FIELD_TYPES.NUMBER]: {
    type: FIELD_TYPES.NUMBER,
    label: 'Number Input',
    icon: '🔢',
    defaultProps: {
      label: 'Number Field',
      placeholder: 'Enter number...',
      required: false,
      min: '',
      max: ''
    }
  },
  [FIELD_TYPES.TEXTAREA]: {
    type: FIELD_TYPES.TEXTAREA,
    label: 'Textarea',
    icon: '📄',
    defaultProps: {
      label: 'Text Area',
      placeholder: 'Enter text...',
      required: false,
      rows: 4
    }
  },
  [FIELD_TYPES.SELECT]: {
    type: FIELD_TYPES.SELECT,
    label: 'Select Dropdown',
    icon: '📋',
    defaultProps: {
      label: 'Select Field',
      required: false,
      options: [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' }
      ]
    }
  },
  [FIELD_TYPES.RADIO]: {
    type: FIELD_TYPES.RADIO,
    label: 'Radio Buttons',
    icon: '🔘',
    defaultProps: {
      label: 'Radio Field',
      required: false,
      options: [
        { value: 'option1', label: 'Option 1' },
        { value: 'option2', label: 'Option 2' }
      ]
    }
  },
  [FIELD_TYPES.CHECKBOX]: {
    type: FIELD_TYPES.CHECKBOX,
    label: 'Checkbox',
    icon: '☑️',
    defaultProps: {
      label: 'Checkbox Field',
      required: false
    }
  },
  [FIELD_TYPES.DATE]: {
    type: FIELD_TYPES.DATE,
    label: 'Date Picker',
    icon: '📅',
    defaultProps: {
      label: 'Date Field',
      required: false
    }
  },
  [FIELD_TYPES.FILE]: {
    type: FIELD_TYPES.FILE,
    label: 'File Upload',
    icon: '📎',
    defaultProps: {
      label: 'File Upload',
      required: false,
      accept: ''
    }
  },
  [FIELD_TYPES.HEADING]: {
    type: FIELD_TYPES.HEADING,
    label: 'Heading',
    icon: '📰',
    defaultProps: {
      text: 'Heading Text',
      level: 'h2'
    }
  },
  [FIELD_TYPES.PARAGRAPH]: {
    type: FIELD_TYPES.PARAGRAPH,
    label: 'Paragraph',
    icon: '📃',
    defaultProps: {
      text: 'Paragraph text content goes here...'
    }
  }
}
