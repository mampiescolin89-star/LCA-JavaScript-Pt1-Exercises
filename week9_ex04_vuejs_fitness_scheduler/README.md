# 💪 FlexZone Fitness - Class Scheduler

A Vue.js web application for managing fitness class sessions. Staff can easily add new classes, view the complete schedule, and delete sessions as needed.

## Features

✅ **Add Class Form** - Create new fitness sessions with validation
✅ **Dynamic Schedule List** - View all scheduled classes in real-time
✅ **Delete Sessions** - Remove classes when they're cancelled
✅ **Form Validation** - Ensures all required fields are filled correctly
✅ **Empty State** - Friendly message when no sessions exist
✅ **Responsive Design** - Works seamlessly on mobile and desktop
✅ **Total Session Count** - Automatic tracking of scheduled classes

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup Instructions

1. Navigate to the project directory:
```bash
cd week9_ex04_vuejs_fitness_scheduler
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## Project Structure

```
week9_ex04_vuejs_fitness_scheduler/
├── src/
│   ├── components/
│   │   ├── ClassForm.vue      # Form to add new sessions
│   │   ├── ClassList.vue      # List of all sessions
│   │   └── ClassCard.vue      # Individual session card
│   ├── App.vue                # Main application component
│   └── main.js                # Entry point
├── index.html                 # HTML template
├── vite.config.js             # Vite configuration
├── package.json               # Project dependencies
└── .gitignore                 # Git ignore rules
```

## Technologies Used

- **Vue 3** - Progressive JavaScript framework
- **Vite** - Next generation frontend tooling
- **JavaScript (ES6+)** - Core application logic
- **CSS3** - Styling and responsive design

## Key Vue Concepts Implemented

- **v-model** - Two-way data binding for form inputs
- **v-for** - Dynamic list rendering
- **v-if** - Conditional rendering for empty states
- **Methods** - Form submission and validation
- **Computed Properties** - Total session count
- **Component Props** - Data passing between components
- **Event Emission** - Parent-child communication

## How to Use

1. **Add a Class:**
   - Fill in all required fields (Class Name, Coach, Date, Time, Capacity)
   - Click "Add Class" button
   - The new session appears in the schedule list

2. **View Sessions:**
   - See all scheduled classes in the right panel
   - Total class count updates automatically
   - Classes display coach name, date, time, and capacity

3. **Delete a Session:**
   - Click the "Delete" button on any session
   - Confirm the deletion when prompted
   - Session is removed from the list

## Validation Rules

- **Class Name** - Required, cannot be empty
- **Coach Name** - Required, cannot be empty
- **Date** - Required, must select a date
- **Time** - Required, must select a time
- **Capacity** - Required, must be between 1 and 100

## Deployment

To build for production:

```bash
npm run build
```

This creates an optimized `dist/` folder ready for deployment.

## License

This project is for educational purposes.

## Author

Created as part of the LCA JavaScript Course - Vue.js Exercises
