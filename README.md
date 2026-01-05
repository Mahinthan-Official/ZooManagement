# Zoo Management System

A modern, user-friendly web application for managing zoo animals with a clean UI/UX design.

## Features

- 🦁 Add, edit, and delete animals
- 🔍 Search functionality to find animals quickly
- 📊 View animal details including species, habitat, age, and health status
- 🎨 Modern and responsive design
- ⚡ Fast and efficient data management

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla JS)
- **Backend**: Python Flask
- **Data Storage**: JSON file-based storage

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ZOO_UIUX
```

2. Create a virtual environment (recommended):
```bash
python -m venv venv
```

3. Activate the virtual environment:
- Windows:
```bash
venv\Scripts\activate
```
- Linux/Mac:
```bash
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

## Running the Application

1. Start the Flask server:
```bash
python app.py
```

2. Open your browser and navigate to:
```
http://localhost:5000
```

## Project Structure

```
ZOO_UIUX/
├── app.py                 # Flask backend application
├── requirements.txt       # Python dependencies
├── zoo_data.json         # Data storage (created automatically)
├── templates/
│   └── index.html        # Main HTML template
├── static/
│   ├── style.css         # Stylesheet
│   └── script.js         # Frontend JavaScript
└── README.md             # This file
```

## Usage

1. **Add an Animal**: Fill in the form with animal details and click "Add Animal"
2. **Edit an Animal**: Click the "Edit" button on any animal card, modify the details, and click "Update Animal"
3. **Delete an Animal**: Click the "Delete" button on any animal card and confirm
4. **Search**: Use the search box to filter animals by name, species, or habitat

## API Endpoints

- `GET /api/animals` - Get all animals
- `POST /api/animals` - Add a new animal
- `PUT /api/animals/<id>` - Update an animal
- `DELETE /api/animals/<id>` - Delete an animal

## UI/UX Design

This application follows modern UI/UX principles including:
- Clean and intuitive interface
- Responsive design for all devices
- Smooth animations and transitions
- Clear visual feedback
- Accessible color schemes
- User-friendly error handling

For detailed information about the UI/UX design, see `UI_UX_Documentation.md`.

## License

This project is open source and available for educational purposes.

