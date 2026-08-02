import tensorflow as tf
import numpy as np

def test_preprocessing():
    model_path = "model/brain_tumor_model.keras"
    model = tf.keras.models.load_model(model_path, compile=False)
    
    # Generate random image
    img = np.random.rand(1, 224, 224, 3).astype(np.float32) * 255.0
    
    # Test different preprocessing
    preprocs = {
        "Raw [0, 255]": img,
        "Normalized [0, 1]": img / 255.0,
        "Rescaled [-1, 1]": (img / 127.5) - 1.0,
        "BGR [0, 255]": img[:, :, :, ::-1],
    }
    
    for name, data in preprocs.items():
        pred = model(data, training=False).numpy()[0]
        print(f"{name}: Predicted Class Index={np.argmax(pred)}, Confidence={np.max(pred):.4f}, Probs={pred}")

if __name__ == "__main__":
    test_preprocessing()
