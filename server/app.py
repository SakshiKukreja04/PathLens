import os
from dotenv import load_dotenv
from flask import Flask, request, jsonify, g
import firebase_admin
from firebase_admin import auth, credentials
from google.cloud import firestore
from functools import wraps
from education_state_service import store_education_state
from flask_cors import CORS
load_dotenv()

import secrets
print(secrets.token_hex(32))

# Enable CORS for frontend-backend communication
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow all origins for local development  

# Load Firebase credentials from environment variable
cred_path = os.environ.get('GOOGLE_APPLICATION_CREDENTIALS')
if not cred_path:
    raise RuntimeError('GOOGLE_APPLICATION_CREDENTIALS env var not set')
cred = credentials.Certificate(cred_path)

# Initialize Firebase Admin and Firestore
firebase_admin.initialize_app(cred)
firestore_client = firestore.Client()




# Middleware to verify Firebase ID token
def firebase_auth_required(f):
    @wraps(f)
    def decorated_function(*args, **kwargs):
        auth_header = request.headers.get('Authorization')
        if not auth_header or not auth_header.startswith('Bearer '):
            return jsonify({'error': 'Unauthorized'}), 401
        id_token = auth_header.split('Bearer ')[1]
        try:
            decoded_token = auth.verify_id_token(id_token)
            g.user = {
                'uid': decoded_token['uid'],
                'email': decoded_token.get('email')
            }
        except Exception:
            return jsonify({'error': 'Invalid or expired token'}), 401
        return f(*args, **kwargs)
    return decorated_function

# Example protected route
@app.route('/api/education-state', methods=['POST'])
@firebase_auth_required
def create_education_state():
    user = g.get('user')
    data = request.get_json(force=True)
    if not data:
        return jsonify({'error': 'Missing input'}), 400
    try:
        state_id = store_education_state(firestore_client, user['uid'], data)
        return jsonify({'state_id': state_id}), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Example protected route
@app.route('/api/protected', methods=['GET'])
@firebase_auth_required
def protected():
    user = g.get('user')
    return jsonify({'uid': user['uid'], 'email': user['email']})

if __name__ == '__main__':
    app.run(debug=True)
