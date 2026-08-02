import tensorflow as tf
import numpy as np
from PIL import Image
import os

def test_inference(model, classes, image_path):
    image = Image.open(image_path).convert("RGB").resize((224, 224))
    img_array = np.array(image, dtype=np.float32)
    
    schemes = {
        "RAW [0-255]": img_array.reshape(1, 224, 224, 3),
        "NORM [0-1]": (img_array / 255.0).reshape(1, 224, 224, 3),
        "RESCALE [-1,1]": ((img_array / 127.5) - 1.0).reshape(1, 224, 224, 3),
        "BGR [0-255]": img_array[:, :, ::-1].reshape(1, 224, 224, 3)
    }
    
    print(f"\n=== {os.path.basename(image_path)} ===")
    best_conf = 0
    best_pred = ""
    best_scheme = ""
    for name, data in schemes.items():
        pred = model.predict(data, verbose=0)[0]
        idx = np.argmax(pred)
        conf = pred[idx]
        all_probs = {classes[i]: round(float(pred[i]), 4) for i in range(len(classes))}
        print(f"  {name}: {classes[idx]} ({conf:.4f}) | {all_probs}")
        if conf > best_conf:
            best_conf = conf
            best_pred = classes[idx]
            best_scheme = name
    print(f"  BEST: {best_scheme} -> {best_pred} ({best_conf:.4f})")

model = tf.keras.models.load_model("model/brain_tumor_model.keras", compile=False)
classes = ["glioma", "meningioma", "notumor", "pituitary"]

for f in os.listdir("debug_uploads"):
    test_inference(model, classes, os.path.join("debug_uploads", f))

print("\nDone.")
