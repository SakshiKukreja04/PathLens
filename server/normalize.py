def normalize_education_input(data):
    """
    Normalize education input for predictable structure and case safety.
    Returns a dict with normalized values.
    """
    def norm(val):
        if isinstance(val, str):
            return val.strip().lower()
        return val

    return {
        'last_qualification': norm(data.get('last_qualification', '')),
        'board': norm(data.get('board', '')),
        'stream': norm(data.get('stream', '')),
        'subjects': [norm(s) for s in data.get('subjects', [])],
        'current_status': norm(data.get('current_status', '')),
        'gap_years': int(data.get('gap_years', 0)),
        'age': int(data.get('age', 0)),
    }
