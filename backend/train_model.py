"""
Brain Tumor Classification Model Training Script
================================================
Dataset: Brain Tumor Classification (MRI) by Sartaj
Classes: glioma, meningioma, notumor, pituitary
Architecture: MobileNetV2 with fine-tuning
"""

import tensorflow as tf
import numpy as np
import os
import pathlib

# ---- CONFIG ----
IMG_SIZE = (224, 224)
BATCH_SIZE = 32
EPOCHS_FROZEN = 10
EPOCHS_FINETUNE = 10
TRAIN_DIR = "dataset/Training"
TEST_DIR  = "dataset/Testing"
SAVE_PATH = "model/brain_tumor_model.keras"
# These must match the actual folder names in the dataset
CLASSES = ["glioma_tumor", "meningioma_tumor", "no_tumor", "pituitary_tumor"]
# These are the short labels used by the API
CLASSES_SHORT = ["glioma", "meningioma", "notumor", "pituitary"]

# ---- LOAD DATA ----
print("Loading datasets...")

train_ds = tf.keras.utils.image_dataset_from_directory(
    TRAIN_DIR,
    class_names=CLASSES,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    label_mode='categorical',
    shuffle=True,
    seed=42
)

val_ds = tf.keras.utils.image_dataset_from_directory(
    TEST_DIR,
    class_names=CLASSES,
    image_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    label_mode='categorical',
    shuffle=False
)

# ---- AUGMENTATION ----
data_augmentation = tf.keras.Sequential([
    tf.keras.layers.RandomFlip("horizontal"),
    tf.keras.layers.RandomRotation(0.1),
    tf.keras.layers.RandomZoom(0.1),
    tf.keras.layers.RandomContrast(0.1),
])

# Normalize 0-1
normalization_layer = tf.keras.layers.Rescaling(1./255)

# Preprocess pipeline
AUTOTUNE = tf.data.AUTOTUNE
train_ds = train_ds.map(lambda x, y: (normalization_layer(data_augmentation(x, training=True)), y), num_parallel_calls=AUTOTUNE).prefetch(AUTOTUNE)
val_ds = val_ds.map(lambda x, y: (normalization_layer(x), y), num_parallel_calls=AUTOTUNE).prefetch(AUTOTUNE)

# ---- MODEL ----
print("Building model...")
base_model = tf.keras.applications.MobileNetV2(
    input_shape=(*IMG_SIZE, 3),
    include_top=False,
    weights="imagenet"
)
base_model.trainable = False  # Freeze base first

inputs = tf.keras.Input(shape=(*IMG_SIZE, 3))
x = base_model(inputs, training=False)
x = tf.keras.layers.GlobalAveragePooling2D()(x)
x = tf.keras.layers.Dropout(0.3)(x)
x = tf.keras.layers.Dense(128, activation='relu')(x)
x = tf.keras.layers.Dropout(0.2)(x)
outputs = tf.keras.layers.Dense(len(CLASSES), activation='softmax')(x)
model = tf.keras.Model(inputs, outputs)

model.compile(
    optimizer=tf.keras.optimizers.Adam(1e-3),
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

# ---- PHASE 1: Train head only ----
print(f"\nPhase 1: Training head ({EPOCHS_FROZEN} epochs)...")
callbacks = [
    tf.keras.callbacks.EarlyStopping(patience=3, restore_best_weights=True, monitor='val_accuracy'),
    tf.keras.callbacks.ModelCheckpoint(SAVE_PATH, save_best_only=True, monitor='val_accuracy')
]
history1 = model.fit(train_ds, validation_data=val_ds, epochs=EPOCHS_FROZEN, callbacks=callbacks)

# ---- PHASE 2: Fine-tune top layers ----
print(f"\nPhase 2: Fine-tuning ({EPOCHS_FINETUNE} epochs)...")
base_model.trainable = True
# Freeze all layers except the last 30
for layer in base_model.layers[:-30]:
    layer.trainable = False

model.compile(
    optimizer=tf.keras.optimizers.Adam(1e-5),  # lower LR for fine-tuning
    loss='categorical_crossentropy',
    metrics=['accuracy']
)

history2 = model.fit(train_ds, validation_data=val_ds, epochs=EPOCHS_FINETUNE, callbacks=callbacks)

# ---- SAVE ----
model.save(SAVE_PATH)
print(f"\nModel saved to {SAVE_PATH}")

# ---- VERIFY ----
print("\n=== Quick Verification ===")
zeros = np.zeros((1, 224, 224, 3), dtype=np.float32)
ones = np.ones((1, 224, 224, 3), dtype=np.float32)
p_zeros = model.predict(zeros, verbose=0)[0]
p_ones = model.predict(ones, verbose=0)[0]
print(f"All-zeros: {dict(zip(CLASSES, [round(float(v), 4) for v in p_zeros]))}")
print(f"All-ones : {dict(zip(CLASSES, [round(float(v), 4) for v in p_ones]))}")
diff = np.abs(p_zeros - p_ones).sum()
print(f"Prediction difference (should be > 0.3): {diff:.4f}")
print("SUCCESS: Model is responsive!" if diff > 0.3 else "WARNING: Model still not responsive!")
