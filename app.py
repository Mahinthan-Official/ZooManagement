from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import json
import os

app = Flask(__name__)
CORS(app)

# Data file to store zoo animals
DATA_FILE = 'zoo_data.json'

def load_data():
    """Load zoo data from JSON file"""
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r') as f:
            return json.load(f)
    return {"animals": []}

def save_data(data):
    """Save zoo data to JSON file"""
    with open(DATA_FILE, 'w') as f:
        json.dump(data, f, indent=2)

@app.route('/')
def index():
    """Serve the main page"""
    return render_template('index.html')

@app.route('/api/animals', methods=['GET'])
def get_animals():
    """Get all animals"""
    data = load_data()
    return jsonify(data['animals'])

@app.route('/api/animals', methods=['POST'])
def add_animal():
    """Add a new animal"""
    data = load_data()
    new_animal = request.json
    
    # Generate ID
    if data['animals']:
        new_id = max(animal['id'] for animal in data['animals']) + 1
    else:
        new_id = 1
    
    new_animal['id'] = new_id
    data['animals'].append(new_animal)
    save_data(data)
    
    return jsonify(new_animal), 201

@app.route('/api/animals/<int:animal_id>', methods=['PUT'])
def update_animal(animal_id):
    """Update an existing animal"""
    data = load_data()
    
    for i, animal in enumerate(data['animals']):
        if animal['id'] == animal_id:
            updated_animal = request.json
            updated_animal['id'] = animal_id
            data['animals'][i] = updated_animal
            save_data(data)
            return jsonify(updated_animal)
    
    return jsonify({"error": "Animal not found"}), 404

@app.route('/api/animals/<int:animal_id>', methods=['DELETE'])
def delete_animal(animal_id):
    """Delete an animal"""
    data = load_data()
    
    for i, animal in enumerate(data['animals']):
        if animal['id'] == animal_id:
            deleted_animal = data['animals'].pop(i)
            save_data(data)
            return jsonify(deleted_animal)
    
    return jsonify({"error": "Animal not found"}), 404

if __name__ == '__main__':
    app.run(debug=True, port=5000)

