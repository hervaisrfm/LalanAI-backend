from fastapi import FastAPI, UploadFile, File, Form
import face_recognition
import numpy as np
import json

app = FastAPI()


# =========================
# REGISTER FACE (test simple)
# =========================
@app.post("/register-face")
async def register_face(
    user_id: str = Form(...),
    file: UploadFile = File(...)
):
    image = face_recognition.load_image_file(file.file)
    encodings = face_recognition.face_encodings(image)

    if len(encodings) == 0:
        return {"success": False, "message": "Aucun visage détecté"}

    encoding = encodings[0]

    # ici on retourne juste l'encoding (NestJS peut le stocker si tu veux)
    return {
        "success": True,
        "userId": user_id,
        "encoding": encoding.tolist()
    }


# =========================
# VERIFY FACE (LOGIN)
# =========================
@app.post("/verify-face")
async def verify_face(
    file: UploadFile = File(...),
    users: str = Form(...)
):
    users = json.loads(users)

    image = face_recognition.load_image_file(file.file)
    unknown_encodings = face_recognition.face_encodings(image)

    if len(unknown_encodings) == 0:
        return {"matched": False, "message": "Aucun visage détecté"}

    unknown_encoding = unknown_encodings[0]

    for user in users:
        if not user.get("faceEncoding"):
            continue

        saved_encoding = np.array(user["faceEncoding"])

        match = face_recognition.compare_faces(
            [saved_encoding],
            unknown_encoding,
            tolerance=0.5
        )

        if match[0]:
            return {
                "matched": True,
                "userId": user["id"]
            }

    return {"matched": False}