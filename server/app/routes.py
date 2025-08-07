# Flask API routes: /predict, /submit-form
import os
from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
from .utils import load_model, predict_image

bp = Blueprint('api', __name__)
model = load_model()

UPLOAD_FOLDER = os.path.join(os.getcwd(), "server/app/uploads")
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

@bp.route('/', methods=['GET'])
def home():
    return jsonify({"message": "Flask backend is running. Use /api/predict for predictions."})

@bp.route('/api/predict', methods=['POST'])
def predict():
    # Validate file
    if 'image' not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files['image']
    if file.filename == '':
        return jsonify({"error": "Empty filename"}), 400

    # Save image
    filename = secure_filename(file.filename)
    filepath = os.path.join(UPLOAD_FOLDER, filename)
    file.save(filepath)

    # Predict (mock result if model fails)
    try:
        prediction = predict_image(model, filepath)
    except Exception as e:
        prediction = {
            "tumor_type": "Unknown",
            "diagnosis": "Model Error",
            "recommendation": f"Error: {str(e)}"
        }

    os.remove(filepath)  # cleanup
    return jsonify(prediction)


# def predict():
#     file = request.files.get('image')
#     if not file:
#         return jsonify({"error": "No image uploaded"}), 400

#     filename = secure_filename(file.filename)
#     filepath = os.path.join(UPLOAD_FOLDER, filename)
#     file.save(filepath)

#     prediction = predict_image(model, filepath)

#     # cleanup
#     os.remove(filepath)
#     return jsonify(prediction)
