import tensorflow as tf
import numpy as np

model = tf.keras.models.load_model("model/brain_tumor_model.keras", compile=False)
classes = ["glioma", "meningioma", "notumor", "pituitary"]

print("=== Model Architecture ===")
model.summary()

print("\n=== Layer Weights Analysis ===")
trainable_layers = 0
frozen_layers = 0
for layer in model.layers:
    if hasattr(layer, 'kernel'):
        weights = layer.kernel.numpy()
        std = np.std(weights)
        mean = np.mean(weights)
        print(f"  {layer.name}: mean={mean:.6f}, std={std:.6f}, shape={weights.shape}")
        if std < 1e-5:
            print(f"    !! WARNING: Very low std dev - weights may not be trained!")
    if layer.trainable:
        trainable_layers += 1
    else:
        frozen_layers += 1

print(f"\nTrainable layers: {trainable_layers}")
print(f"Frozen layers: {frozen_layers}")

print("\n=== Test Predictions with Zeros and Ones ===")
zeros = np.zeros((1, 224, 224, 3), dtype=np.float32)
ones = np.ones((1, 224, 224, 3), dtype=np.float32) * 255.0

p_zeros = model.predict(zeros, verbose=0)[0]
p_ones = model.predict(ones, verbose=0)[0]

print(f"All-zeros: {dict(zip(classes, [round(float(v), 4) for v in p_zeros]))}")
print(f"All-255: {dict(zip(classes, [round(float(v), 4) for v in p_ones]))}")
print(f"\nDifference (zero vs 255): {np.abs(p_zeros - p_ones).sum():.6f}")
if np.abs(p_zeros - p_ones).sum() < 0.01:
    print("CONCLUSION: Model is not responding to input changes - likely untrained or collapsed model!")
else:
    print("CONCLUSION: Model responds to input changes - might be preprocessing mismatch.")
