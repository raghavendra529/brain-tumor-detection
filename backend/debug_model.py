import tensorflow as tf
import numpy as np

def debug_model():
    model_path = "model/brain_tumor_model.keras"
    model = tf.keras.models.load_model(model_path, compile=False)
    
    # Dump model config to see the layers again
    import json
    with open("model_debug_config.json", "w") as f:
        json.dump(model.get_config(), f, indent=4)
    
    print("Layer Analysis:")
    for layer in model.layers:
        if isinstance(layer, (tf.keras.layers.Normalization, tf.keras.layers.Rescaling)):
            print(f"\nLayer: {layer.name} ({type(layer).__name__})")
            if hasattr(layer, 'get_config'):
                config = layer.get_config()
                if 'scale' in config: print(f"  Scale: {config['scale']}")
                if 'offset' in config: print(f"  Offset: {config['offset']}")
                if 'mean' in config: print(f"  Mean: {config['mean']}")
                if 'variance' in config: print(f"  Variance: {config['variance']}")
            
            weights = layer.get_weights()
            if weights:
                print(f"  Weights (mean): {np.mean(weights[0]) if len(weights) > 0 else 'N/A'}")
                print(f"  Weights (var): {np.mean(weights[1]) if len(weights) > 1 else 'N/A'}")

    # Test with different ranges
    ranges = [1.0, 255.0]
    classes = ["glioma", "meningioma", "notumor", "pituitary"]
    
    print("\nInference Test:")
    img_base = np.random.rand(1, 224, 224, 3).astype(np.float32)
    for r in ranges:
        img = img_base * r
        pred = model(img, training=False).numpy()[0]
        print(f"Range [0, {r}]: Max Index={np.argmax(pred)}, Confidence={np.max(pred):.4f}, Raw={pred}")

if __name__ == "__main__":
    debug_model()
