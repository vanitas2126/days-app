# Calculator App

A modern calculator application built with React, Vite, TypeScript, React Router, and DaisyUI.

## Features

- **Basic Operations**: Addition (+), Subtraction (-), Multiplication (×), Division (÷)
- **Clear Function**: Reset the calculator with the 'C' button
- **Decimal Support**: Input decimal numbers
- **Modern UI**: Beautiful interface using DaisyUI components
- **Responsive Design**: Works on desktop and mobile devices
- **Navigation**: Home page and Calculator page with React Router

## Tech Stack

- **React 18** with TypeScript
- **Vite** for fast development and building
- **React Router** for navigation
- **DaisyUI** for beautiful UI components
- **TailwindCSS** for styling

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── Calculator.tsx    # Main calculator component
│   ├── Home.tsx         # Home page component
│   └── Layout.tsx       # Layout with navigation
├── App.tsx              # Main app component with routing
├── main.tsx             # Entry point
└── index.css            # Global styles with TailwindCSS
```

## Calculator Features

- **Display**: Full-width input field with right-aligned text
- **Number Buttons**: 0-9 with outline styling
- **Operator Buttons**: +, -, ×, ÷ with primary styling
- **Clear Button**: C button with error styling
- **Equals Button**: = button with success styling
- **Grid Layout**: 4-column responsive grid layout

## Usage

1. Navigate to the Calculator page
2. Click number buttons to input numbers
3. Click operator buttons to perform operations
4. Click the equals (=) button to see the result
5. Use the Clear (C) button to reset the calculator
