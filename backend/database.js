const initSqlJs = require('sql.js')
const fs = require('fs')
const path = require('path')

class DatabaseManager {
  constructor() {
    this.dbPath = path.join(__dirname, 'forms.db')
    this.db = null
    this.init()
  }

  async init() {
    try {
      const SQL = await initSqlJs()
      
      // Try to load existing database
      if (fs.existsSync(this.dbPath)) {
        const filebuffer = fs.readFileSync(this.dbPath)
        this.db = new SQL.Database(filebuffer)
      } else {
        // Create new database
        this.db = new SQL.Database()
        this.createTables()
        this.saveDatabase()
      }
      
      console.log('Database initialized successfully')
    } catch (error) {
      console.error('Error initializing database:', error)
      throw error
    }
  }

  createTables() {
    // Create forms table
    this.db.run(`
      CREATE TABLE IF NOT EXISTS forms (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        fields TEXT,
        created_at TEXT,
        updated_at TEXT
      )
    `)

    // Create submissions table
    this.db.run(`
      CREATE TABLE IF NOT EXISTS submissions (
        id TEXT PRIMARY KEY,
        form_id TEXT,
        data TEXT,
        submitted_at TEXT,
        FOREIGN KEY (form_id) REFERENCES forms (id)
      )
    `)
  }

  saveDatabase() {
    try {
      const data = this.db.export()
      fs.writeFileSync(this.dbPath, data)
    } catch (error) {
      console.error('Error saving database:', error)
    }
  }

  getAllForms() {
    try {
      const stmt = this.db.prepare('SELECT * FROM forms ORDER BY created_at DESC')
      const rows = []
      
      while (stmt.step()) {
        const row = stmt.getAsObject()
        rows.push({
          id: row.id,
          title: row.title,
          description: row.description,
          fields: JSON.parse(row.fields || '[]'),
          createdAt: row.created_at,
          updatedAt: row.updated_at
        })
      }
      
      stmt.free()
      return rows
    } catch (error) {
      console.error('Error getting all forms:', error)
      return []
    }
  }

  getForm(id) {
    try {
      const stmt = this.db.prepare('SELECT * FROM forms WHERE id = ?')
      stmt.bind([id])
      
      if (stmt.step()) {
        const row = stmt.getAsObject()
        stmt.free()
        
        return {
          id: row.id,
          title: row.title,
          description: row.description,
          fields: JSON.parse(row.fields || '[]'),
          createdAt: row.created_at,
          updatedAt: row.updated_at
        }
      }
      
      stmt.free()
      return null
    } catch (error) {
      console.error('Error getting form:', error)
      return null
    }
  }

  createForm(formData) {
    try {
      const stmt = this.db.prepare(`
        INSERT INTO forms (id, title, description, fields, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, ?)
      `)
      
      stmt.run([
        formData.id,
        formData.title,
        formData.description,
        JSON.stringify(formData.fields),
        formData.createdAt,
        formData.updatedAt
      ])
      
      stmt.free()
      this.saveDatabase()
      
      return formData
    } catch (error) {
      console.error('Error creating form:', error)
      throw error
    }
  }

  updateForm(id, formData) {
    try {
      const stmt = this.db.prepare(`
        UPDATE forms 
        SET title = ?, description = ?, fields = ?, updated_at = ?
        WHERE id = ?
      `)
      
      const result = stmt.run([
        formData.title,
        formData.description,
        JSON.stringify(formData.fields),
        formData.updatedAt,
        id
      ])
      
      stmt.free()
      
      if (result.changes > 0) {
        this.saveDatabase()
        return this.getForm(id)
      }
      
      return null
    } catch (error) {
      console.error('Error updating form:', error)
      throw error
    }
  }

  deleteForm(id) {
    try {
      // Delete associated submissions first
      const deleteSubmissions = this.db.prepare('DELETE FROM submissions WHERE form_id = ?')
      deleteSubmissions.run([id])
      deleteSubmissions.free()
      
      // Delete the form
      const deleteForm = this.db.prepare('DELETE FROM forms WHERE id = ?')
      const result = deleteForm.run([id])
      deleteForm.free()
      
      if (result.changes > 0) {
        this.saveDatabase()
        return true
      }
      
      return false
    } catch (error) {
      console.error('Error deleting form:', error)
      throw error
    }
  }

  createSubmission(submissionData) {
    try {
      const stmt = this.db.prepare(`
        INSERT INTO submissions (id, form_id, data, submitted_at)
        VALUES (?, ?, ?, ?)
      `)
      
      stmt.run([
        submissionData.id,
        submissionData.formId,
        JSON.stringify(submissionData.data),
        submissionData.submittedAt
      ])
      
      stmt.free()
      this.saveDatabase()
      
      return submissionData
    } catch (error) {
      console.error('Error creating submission:', error)
      throw error
    }
  }

  getFormSubmissions(formId) {
    try {
      const stmt = this.db.prepare('SELECT * FROM submissions WHERE form_id = ? ORDER BY submitted_at DESC')
      stmt.bind([formId])
      
      const rows = []
      while (stmt.step()) {
        const row = stmt.getAsObject()
        rows.push({
          id: row.id,
          formId: row.form_id,
          data: JSON.parse(row.data || '{}'),
          submittedAt: row.submitted_at
        })
      }
      
      stmt.free()
      return rows
    } catch (error) {
      console.error('Error getting form submissions:', error)
      return []
    }
  }

  getSubmission(id) {
    try {
      const stmt = this.db.prepare('SELECT * FROM submissions WHERE id = ?')
      stmt.bind([id])
      
      if (stmt.step()) {
        const row = stmt.getAsObject()
        stmt.free()
        
        return {
          id: row.id,
          formId: row.form_id,
          data: JSON.parse(row.data || '{}'),
          submittedAt: row.submitted_at
        }
      }
      
      stmt.free()
      return null
    } catch (error) {
      console.error('Error getting submission:', error)
      return null
    }
  }
}

module.exports = DatabaseManager
