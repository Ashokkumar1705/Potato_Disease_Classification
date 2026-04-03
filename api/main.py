from fastapi import FastAPI, File, UploadFile
import uvicorn
import numpy as np
from io import BytesIO
from PIL import Image
from keras.layers import TFSMLayer

app = FastAPI()

# Load SavedModel
MODEL = TFSMLayer("../Saved_models/1", call_endpoint="serving_default")

# IMPORTANT: Must match training order exactly
CLASS_NAME = [
    "Early Blight",
    "Late Blight",
    "Healthy"
]

@app.get("/ping")
async def ping():
    return "API is working"

def read_file_as_image(data) -> np.ndarray:
    image = Image.open(BytesIO(data)).convert("RGB")
    image = image.resize((256, 256))

    
    image = np.array(image).astype(np.float32)

    

    return image

@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    image = read_file_as_image(await file.read())
    img_batch = np.expand_dims(image, axis=0)

    prediction = MODEL(img_batch)
    prediction = list(prediction.values())[0].numpy()

    print("Raw prediction:", prediction)

    predicted_index = np.argmax(prediction[0])
    predicted_class = CLASS_NAME[predicted_index]
    confidence = float(np.max(prediction[0]))

    return {
        "class": predicted_class,
        "confidence": confidence
    }

if __name__ == "__main__":
    uvicorn.run(app, host="localhost", port=8000)
