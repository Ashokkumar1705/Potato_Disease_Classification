# 🥔 Potato Disease Classification

## 📌 Project Overview

This project is an end-to-end deep learning solution for classifying potato leaf diseases using a Convolutional Neural Network (CNN). The model identifies three classes:

* Early Blight
* Late Blight
* Healthy

The system includes:

* Data preprocessing pipeline
* CNN model training
* Evaluation and visualization
* Model saving
* Inference function
* Frontend + Backend integration

---

## ⚙️ Tech Stack

* Python
* TensorFlow / Keras
* NumPy
* Matplotlib

---

## 📂 Dataset

* Source: PlantVillage Dataset
* Total Images: 2152
* Classes: 3

  * Potato___Early_blight
  * Potato___Late_blight
  * Potato___healthy

---

## 🧠 Model Architecture

* Input: 256x256 RGB images
* Layers:

  * Resizing + Rescaling
  * Data Augmentation (Flip, Rotation)
  * Multiple Conv2D + MaxPooling layers
  * Flatten
  * Dense (64)
  * Output Dense (Softmax)

Total Parameters: ~183K

---

## 🔄 Data Pipeline

* Dataset loaded using `image_dataset_from_directory`
* Split into:

  * 80% Training
  * 10% Validation
  * 10% Testing
* Optimizations:

  * Caching
  * Shuffling
  * Prefetching

---

## 🚀 Training Details

* Optimizer: Adam
* Loss Function: Sparse Categorical Crossentropy
* Epochs: 50
* Batch Size: 32

---

## 📊 Results

* Training Accuracy: ~98%+
* Validation Accuracy: ~98%+
* Test Accuracy: **98.44%**

---

## 📈 Visualizations

* Accuracy vs Epochs
* Loss vs Epochs

---

## 💾 Model Saving

The trained model is saved with versioning:

```
../models/{version}
```

---

## 🔍 Inference

Custom prediction function:

* Takes image input
* Returns:

  * Predicted class
  * Confidence score

---

## 🌐 Deployment

* Backend: Model inference API
* Frontend: User interface for uploading leaf images

---

## ▶️ How to Run

### 1. Install Dependencies

```
pip install tensorflow matplotlib numpy
```

### 2. Run Training

```
python train.py
```

### 3. Run Backend

```
python app.py
```

### 4. Open Frontend

* Upload image
* Get prediction instantly

---

## ⚠️ Limitations

* Dataset is relatively small
* Model may fail on unseen real-world conditions
* No transfer learning used

---

## 🔧 Future Improvements

* Use pretrained models (ResNet, EfficientNet)
* Increase dataset size
* Add real-time mobile deployment
* Improve generalization

---

## 📌 Conclusion

This project successfully demonstrates a complete deep learning pipeline from data preprocessing to deployment for plant disease classification.


