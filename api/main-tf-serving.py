from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
import numpy as np
import requests
from io import BytesIO
from PIL import Image

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

CLASS_NAMES = ["Early Blight", "Late Blight", "Healthy"]

TF_SERVING_URL = "http://localhost:8501/v1/models/potatoes_model:predict"


def read_file_as_image(data):

    image = Image.open(BytesIO(data)).convert("RGB")
    image = image.resize((256,256))

    image = np.array(image).astype(np.float32)

    return image.tolist()


@app.post("/predict")

async def predict(file: UploadFile):

    image = read_file_as_image(await file.read())

    data = {

        "instances": [image]

    }

    response = requests.post(

        TF_SERVING_URL,

        json=data

    )

    prediction = response.json()["predictions"][0]

    predicted_class = CLASS_NAMES[np.argmax(prediction)]

    confidence = max(prediction)

    return {

        "class": predicted_class,

        "confidence": float(confidence)

    }
