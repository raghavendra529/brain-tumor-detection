import tensorflow as tf
import numpy as np

def check_norm_weights():
    model_path = "model/brain_tumor_model.keras"
    model = tf.keras.models.load_model(model_path, compile=False)
    
    norm_layer = model.get_layer("normalization")
    weights = norm_layer.get_weights()
    if weights:
        print(f"Normalization Mean Weights: {weights[0]}")
        print(f"Normalization Variance Weights: {weights[1]}")
    else:
        print("Normalization layer has no weights (might be using default config).")

    # Test BGR vs RGB
    img_rgb = np.random.rand(1, 224, 224, 3).astype(np.float32) * 255.0
    img_bgr = img_rgb[:, :, :, ::-1]
    
    print("\nRGB vs BGR Test:")
    pred_rgb = model(img_rgb, training=False).numpy()[0]
    pred_bgr = model(img_bgr, training=False).numpy()[0]
    
    classes = ["glioma", "meningioma", "notumor", "pituitary"]
    print(f"RGB Prediction: {classes[np.argmax(pred_rgb)]} ({np.max(pred_rgb):.4f})")
    print(f"BGR Prediction: {classes[np.argmax(pred_bgr)]} ({np.max(pred_bgr):.4f})")

if __name__ == "__main__":
    check_norm_weights()
