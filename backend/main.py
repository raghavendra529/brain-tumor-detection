from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

import tensorflow as tf
import numpy as np
from PIL import Image
import io
import cv2
import os
import time

app = FastAPI(
    title="Brain Tumor Detection API",
    version="7.0"
)

# Allow React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = None

classes = [
    "glioma",
    "meningioma",
    "notumor",
    "pituitary"
]

# create output folder
os.makedirs("outputs", exist_ok=True)

# serve heatmap images
app.mount("/outputs", StaticFiles(directory="outputs"), name="outputs")


# -----------------------------
# LOAD MODEL
# -----------------------------
@app.on_event("startup")
def load_model():

    global model

    print("Loading model...")

    model = tf.keras.models.load_model(
        "model/brain_tumor_model.keras",
        compile=False
    )

    print("Model loaded successfully")


@app.get("/")
def home():
    return {"message": "Brain Tumor Detection API Running"}


# -----------------------------
# FIND CONV LAYER (for GradCAM)
# -----------------------------
def find_conv_layer(model):

    for layer in reversed(model.layers):

        if isinstance(layer, tf.keras.layers.Conv2D):
            return layer.name

    return None


# -----------------------------
# GENERATE HEATMAP
# -----------------------------
def generate_heatmap(image, img_array):

    conv_layer = find_conv_layer(model)

    try:

        if conv_layer:

            grad_model = tf.keras.models.Model(
                inputs=model.inputs,
                outputs=[
                    model.get_layer(conv_layer).output,
                    model.output
                ]
            )

            with tf.GradientTape() as tape:

                conv_output, predictions = grad_model(img_array)

                class_index = tf.argmax(predictions[0])

                class_channel = predictions[:, class_index]

            grads = tape.gradient(class_channel, conv_output)

            pooled_grads = tf.reduce_mean(grads, axis=(0,1,2))

            conv_output = conv_output[0]

            heatmap = conv_output @ pooled_grads[..., tf.newaxis]

            heatmap = tf.squeeze(heatmap)

            heatmap = tf.maximum(heatmap, 0)

            heatmap /= tf.reduce_max(heatmap)

            heatmap = heatmap.numpy()

            heatmap = cv2.resize(heatmap,(224,224))

            heatmap = np.uint8(255 * heatmap)

            heatmap = cv2.applyColorMap(heatmap, cv2.COLORMAP_JET)

        else:

            # fallback heatmap
            gray = cv2.cvtColor(np.array(image), cv2.COLOR_RGB2GRAY)

            heatmap = cv2.applyColorMap(gray, cv2.COLORMAP_JET)

        original = cv2.cvtColor(np.array(image), cv2.COLOR_RGB2BGR)

        superimposed = cv2.addWeighted(original,0.6,heatmap,0.4,0)

        filename = f"heatmap_{int(time.time())}.jpg"

        path = f"outputs/{filename}"

        cv2.imwrite(path, superimposed)

        return f"http://127.0.0.1:8000/outputs/{filename}"

    except Exception as e:

        print("Heatmap error:", e)

        return None


# -----------------------------
# PREDICT ENDPOINT
# -----------------------------
@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    contents = await file.read()

    image = Image.open(io.BytesIO(contents)).convert("RGB")

    image = image.resize((224,224))

    # IMPORTANT: correct preprocessing
    img = np.array(image).astype("float32")

    img = (img / 127.5) - 1

    img = img.reshape(1,224,224,3)

    preds = model.predict(img)[0]

    print("Predictions:", preds)

    predicted_index = int(np.argmax(preds))

    predicted_class = classes[predicted_index]

    confidence = float(np.max(preds))

    probabilities = {
        classes[i]: float(preds[i])
        for i in range(len(classes))
    }

    # generate heatmap
    heatmap_url = generate_heatmap(image, img)

    return {
        "prediction": predicted_class,
        "confidence": confidence,
        "probabilities": probabilities,
        "heatmap_url": heatmap_url
    }