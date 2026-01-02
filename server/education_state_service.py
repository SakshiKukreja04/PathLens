import uuid
from datetime import datetime
from google.cloud import firestore
from normalize import normalize_education_input

def store_education_state(firestore_client, user_id, raw_input):
    normalized = normalize_education_input(raw_input)
    state_id = str(uuid.uuid4())
    doc_ref = firestore_client.collection('education_states').document(state_id)
    snapshot = {
        'state_id': state_id,
        'user_id': user_id,
        'raw_input': raw_input,
        'normalized': normalized,
        'created_at': datetime.utcnow().isoformat() + 'Z',
    }
    doc_ref.set(snapshot)
    return state_id
