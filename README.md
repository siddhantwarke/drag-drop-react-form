# Form Builder - Dynamic Form Creator

A comprehensive Form.io-like application that allows you to create dynamic, reusable forms using drag-and-drop functionality. Built with React.js frontend and Node.js Express backend with SQL.js database.

## Features

### 🎯 Core Functionality
- **Drag & Drop Form Builder**: Intuitive interface for creating forms
- **Multiple Field Types**: Text, email, number, textarea, select, radio, checkbox, date, file upload, headings, and paragraphs
- **Real-time Preview**: See your form as you build it
- **Field Configuration**: Customize labels, placeholders, validation, and options
- **Form Management**: Save, edit, and delete forms

### 🔗 Integration & Sharing
- **Unique URLs**: Each form gets a shareable URL for easy integration
- **JSON Schema Export**: Export forms as JSON schema for external use
- **Form Submission**: Handle form submissions with file upload support
- **API Integration**: RESTful API for seamless integration with other applications

### 🎨 User Experience
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Mobile Friendly**: Works perfectly on all device sizes
- **Fast Performance**: Built with Vite for optimal development and build performance

## Technology Stack

### Frontend
- **React.js** - Component-based UI library
- **Vite** - Fast build tool and development server
- **React DnD** - Drag and drop functionality
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **SQL.js** - Lightweight in-memory SQL database
- **Multer** - File upload handling
- **CORS** - Cross-origin resource sharing

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Frontend Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Backend Setup
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

For development with auto-restart:
```bash
npm run dev
```

## Usage

### Creating Forms
1. Navigate to the application in your browser
2. Click "Create New Form" or go to `/builder`
3. Drag fields from the left panel to the form canvas
4. Configure field properties by clicking the edit icon
5. Save your form to get a shareable URL

### Sharing Forms
- Each saved form gets a unique URL: `/form/{form-id}`
- Copy the URL to share with others
- Forms can be embedded in other applications

### Form Integration
Forms can be integrated into other applications in multiple ways:

#### 1. Direct URL Integration
```html
<iframe src="https://your-domain.com/form/form-id" width="100%" height="600"></iframe>
```

#### 2. JSON Schema Export
Export the form as JSON schema and implement your own renderer:
```javascript
// GET /api/forms/{id}/schema
const schema = await fetch('/api/forms/form-id/schema').then(r => r.json())
```

#### 3. API Integration
Use the REST API to integrate form functionality:
```javascript
// Get form definition
const form = await fetch('/api/forms/form-id').then(r => r.json())

// Submit form data
await fetch('/api/forms/form-id/submit', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData)
})
```

## API Endpoints

### Forms
- `GET /api/forms` - Get all forms
- `GET /api/forms/:id` - Get specific form
- `POST /api/forms` - Create new form
- `PUT /api/forms/:id` - Update form
- `DELETE /api/forms/:id` - Delete form
- `GET /api/forms/:id/schema` - Get form JSON schema

### Submissions
- `POST /api/forms/:id/submit` - Submit form data
- `GET /api/forms/:id/submissions` - Get form submissions

## Field Types

### Input Fields
- **Text Input**: Single-line text input
- **Email Input**: Email validation
- **Number Input**: Numeric input with min/max validation
- **Textarea**: Multi-line text input
- **Date Picker**: Date selection
- **File Upload**: File upload with type restrictions

### Selection Fields
- **Select Dropdown**: Single selection from options
- **Radio Buttons**: Single selection with radio buttons
- **Checkbox**: Boolean true/false selection

### Layout Elements
- **Heading**: Configurable heading text (h1-h6)
- **Paragraph**: Static text content

## Project Structure

```
├── src/
│   ├── components/          # Reusable React components
│   │   ├── DraggableField.jsx
│   │   ├── FieldPalette.jsx
│   │   ├── FormCanvas.jsx
│   │   ├── FormField.jsx
│   │   └── Navbar.jsx
│   ├── pages/              # Main page components
│   │   ├── FormBuilder.jsx
│   │   ├── FormList.jsx
│   │   └── FormRenderer.jsx
│   ├── utils/              # Utility functions
│   │   ├── api.js
│   │   └── fieldTypes.js
│   ├── App.jsx             # Main application component
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles
├── backend/                # Backend server
│   ├── server.js           # Express server
│   ├── database.js         # Database manager
│   └── package.json        # Backend dependencies
├── public/                 # Static assets
└── package.json            # Frontend dependencies
```

## Development

### Running in Development Mode
1. Start the backend server:
   ```bash
   cd backend
   npm run dev
   ```

2. Start the frontend development server:
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:5173`

### Building for Production
```bash
# Build the frontend
npm run build

# The backend can be deployed as-is
cd backend
npm start
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the GitHub repository.
