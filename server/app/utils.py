# Helpers: image preprocessing, prediction, etc.

import tensorflow as tf
import numpy as np
from PIL import Image

MODEL_PATH = "/Users/blessadeik/Documents/PhD Stuff/Skin_Cancer_AI_App/server/app/model/resnet50_skin_model_5.h5"

def load_model():
    try:
        return tf.keras.models.load_model(MODEL_PATH)
    except:
        return None 

def preprocess_image(image_path):
    img = Image.open(image_path).convert("RGB").resize((224, 224))
    img = np.array(img) / 255.0
    return np.expand_dims(img, axis=0)

def predict_image(model, image_path):
    if model is None:
        return {
            "tumor_type":"Benign",
            "diagnosis":"Nevus",
            "recommendation":"Please upload a real model to enable predictions."
        }
    img = preprocess_image(image_path)
    preds = model.predict(img)[0]
    # Mock results for now
    return {
        "tumor_type": "Malignant" if preds[0] > 0.5 else "Benign",
        "diagnosis": "Melanoma" if preds[0] > 0.5 else "Nevus",
        "recommendation": "Please visit a dermatologist for further evaluation."
    }
