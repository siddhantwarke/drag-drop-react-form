<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Form Builder Application - Copilot Instructions

This is a comprehensive Form.io-like application built with React.js frontend and Node.js Express backend. The application allows users to create dynamic forms using drag-and-drop functionality.

## Architecture
- **Frontend**: React.js with Vite, using React DnD for drag-and-drop functionality
- **Backend**: Node.js with Express.js REST API
- **Database**: SQL.js for lightweight local database storage
- **Styling**: Tailwind CSS for modern UI components

## Key Features
- Drag-and-drop form builder interface
- Multiple field types (text, email, number, textarea, select, radio, checkbox, date, file, heading, paragraph)
- Real-time form preview and editing
- Form saving and loading with unique URLs
- JSON schema export functionality
- Form submission handling with file upload support
- Responsive design with modern UI

## Code Style Guidelines
- Use functional React components with hooks
- Follow React best practices for state management
- Use Tailwind CSS classes for styling
- Implement proper error handling in API calls
- Use descriptive variable and function names
- Add JSDoc comments for complex functions

## File Structure
- `src/components/` - Reusable React components
- `src/pages/` - Main page components (FormBuilder, FormRenderer, FormList)
- `src/utils/` - Utility functions and API calls
- `backend/` - Express.js server and database logic
