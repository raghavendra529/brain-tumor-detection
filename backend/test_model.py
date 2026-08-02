import tensorflow as tf

try:
    model = tf.keras.models.load_model("model/brain_tumor_model.keras", compile=False)
    print("✅ Model loaded successfully")

except Exception as e:
    print("❌ Model failed to load")
    print(e)