const express = require('express')
const cors = require('cors')
const { v4: uuidv4 } = require('uuid')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const DatabaseManager = require('./database')

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.static('uploads'))

// Initialize database
const db = new DatabaseManager()

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads'
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir)
    }
    cb(null, uploadDir)
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
  }
})

const upload = multer({ storage })

// Routes

// Get all forms
app.get('/api/forms', (req, res) => {
  try {
    const forms = db.getAllForms()
    res.json(forms)
  } catch (error) {
    console.error('Error fetching forms:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get a specific form
app.get('/api/forms/:id', (req, res) => {
  try {
    const form = db.getForm(req.params.id)
    if (!form) {
      return res.status(404).json({ error: 'Form not found' })
    }
    res.json(form)
  } catch (error) {
    console.error('Error fetching form:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Create a new form
app.post('/api/forms', (req, res) => {
  try {
    const formData = {
      id: uuidv4(),
      title: req.body.title || 'Untitled Form',
      description: req.body.description || '',
      fields: req.body.fields || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    const savedForm = db.createForm(formData)
    res.status(201).json(savedForm)
  } catch (error) {
    console.error('Error creating form:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Update a form
app.put('/api/forms/:id', (req, res) => {
  try {
    const formData = {
      ...req.body,
      id: req.params.id,
      updatedAt: new Date().toISOString()
    }

    const updatedForm = db.updateForm(req.params.id, formData)
    if (!updatedForm) {
      return res.status(404).json({ error: 'Form not found' })
    }

    res.json(updatedForm)
  } catch (error) {
    console.error('Error updating form:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Delete a form
app.delete('/api/forms/:id', (req, res) => {
  try {
    const deleted = db.deleteForm(req.params.id)
    if (!deleted) {
      return res.status(404).json({ error: 'Form not found' })
    }
    res.status(204).send()
  } catch (error) {
    console.error('Error deleting form:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Submit form data
app.post('/api/forms/:id/submit', upload.any(), (req, res) => {
  try {
    const formId = req.params.id
    const form = db.getForm(formId)
    
    if (!form) {
      return res.status(404).json({ error: 'Form not found' })
    }

    // Process form data
    const submissionData = { ...req.body }
    
    // Handle file uploads
    if (req.files && req.files.length > 0) {
      req.files.forEach(file => {
        submissionData[file.fieldname] = file.filename
      })
    }

    const submission = {
      id: uuidv4(),
      formId,
      data: submissionData,
      submittedAt: new Date().toISOString()
    }

    const savedSubmission = db.createSubmission(submission)
    res.status(201).json(savedSubmission)
  } catch (error) {
    console.error('Error submitting form:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Get form submissions
app.get('/api/forms/:id/submissions', (req, res) => {
  try {
    const submissions = db.getFormSubmissions(req.params.id)
    res.json(submissions)
  } catch (error) {
    console.error('Error fetching submissions:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Export form as JSON schema
app.get('/api/forms/:id/schema', (req, res) => {
  try {
    const form = db.getForm(req.params.id)
    if (!form) {
      return res.status(404).json({ error: 'Form not found' })
    }

    const schema = {
      $schema: 'http://json-schema.org/draft-07/schema#',
      type: 'object',
      title: form.title,
      description: form.description,
      properties: {},
      required: []
    }

    // Convert form fields to JSON schema
    form.fields.forEach(field => {
      if (field.type !== 'heading' && field.type !== 'paragraph') {
        let property = {
          title: field.label
        }

        switch (field.type) {
          case 'text':
          case 'email':
          case 'textarea':
            property.type = 'string'
            if (field.type === 'email') {
              property.format = 'email'
            }
            break
          case 'number':
            property.type = 'number'
            if (field.props.min) property.minimum = parseFloat(field.props.min)
            if (field.props.max) property.maximum = parseFloat(field.props.max)
            break
          case 'date':
            property.type = 'string'
            property.format = 'date'
            break
          case 'checkbox':
            property.type = 'boolean'
            break
          case 'select':
          case 'radio':
            property.type = 'string'
            property.enum = field.props.options?.map(opt => opt.value) || []
            break
          case 'file':
            property.type = 'string'
            property.format = 'binary'
            break
        }

        schema.properties[field.id] = property
        
        if (field.props.required) {
          schema.required.push(field.id)
        }
      }
    })

    res.json(schema)
  } catch (error) {
    console.error('Error generating schema:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
  console.log(`API available at http://localhost:${PORT}/api`)
})
