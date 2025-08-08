# Test Case Generator

## Overview
The Test Case Generator is a React-based web application designed to help developers generate comprehensive test cases for their GitHub repositories. It integrates with GitHub to select files, generate AI-powered test summaries, and produce test code in multiple programming languages. The app features a modern UI with progress tracking, interactive previews, and export options.

## Features
- GitHub repository integration for file selection
- AI-generated test summaries and test code
- Interactive test case previews with expandable details
- Progress bar to track generation steps
- Export test cases in JavaScript, TypeScript, Python, or JSON formats
- Responsive and modern UI design

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (Node package manager)

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the frontend directory:
   ```bash
   cd test-case-generator-frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application
Start the development server:
```bash
npm start
```
The app will be available at `http://localhost:3000`.

### Backend Server
Ensure the backend server is running on `http://localhost:8000` to enable AI test case generation features.

## Project Structure
- `src/pages/Generator.jsx`: Main page for generating test cases
- `src/components/`: Reusable React components including RepoList, FileSelector, TestSummaryList, TestCodeViewer, ProgressBar, TestCasePreview, ExportOptions
- `src/styles/`: CSS files for styling the application

## Usage
1. Select a GitHub repository and choose files to generate test cases for.
2. Generate AI-powered test summaries.
3. Select a summary and generate test code.
4. Preview test cases interactively.
5. Export test cases in the desired format.

## Contributing
Contributions are welcome! Please open issues or submit pull requests for improvements or bug fixes.


