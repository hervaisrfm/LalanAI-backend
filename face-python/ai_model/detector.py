import cv2
import numpy as np
from ultralytics import YOLO
from ai_model.config import YOLO_CONFIG


class TrafficDetector:
    def __init__(self):
        print("=== DETECTOR LOADED ===")
        print("Model:", YOLO_CONFIG["model_path"])
        print("Confidence:", YOLO_CONFIG["confidence_threshold"])

        self.model = YOLO(YOLO_CONFIG["model_path"])
        self.device = YOLO_CONFIG["device"]
        self.classes = YOLO_CONFIG["classes"]
        self.confidence = YOLO_CONFIG["confidence_threshold"]

        # Poids pour congestion intelligente
        self.weights = {
            "person": 0.2,
            "bicycle": 0.5,
            "car": 1.0,
            "motorcycle": 1.0,
            "bus": 2.0,
            "truck": 2.0,
        }

    def analyze_image(self, image_bytes: bytes):
        np_arr = np.frombuffer(image_bytes, np.uint8)
        frame = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

        if frame is None:
            raise ValueError("Image invalide")

        return self.analyze_frame(frame)

    def analyze_frame(self, frame):
        if frame is None:
            raise ValueError("Frame invalide")

        results = self.model.predict(
            source=frame,
            conf=self.confidence,
            classes=self.classes,
            device=self.device,
            verbose=False,
        )[0]

        detections = []

        # Comptage par type
        counts = {
            "person": 0,
            "bicycle": 0,
            "car": 0,
            "motorcycle": 0,
            "bus": 0,
            "truck": 0,
        }

        weighted_score = 0

        h, w = frame.shape[:2]
        frame_area = h * w

        occupied_area = 0
        total_objects = 0

        if results.boxes is not None:
            print("Boxes detected:", len(results.boxes))

            for box in results.boxes:
                cls_id = int(box.cls[0])
                conf = float(box.conf[0])
                x1, y1, x2, y2 = map(int, box.xyxy[0])

                class_name = results.names[cls_id]

                print("Detected:", class_name, conf)

                detections.append({
                    "class": class_name,
                    "confidence": conf,
                    "bbox": [x1, y1, x2, y2],
                })

                # Comptage
                if class_name in counts:
                    counts[class_name] += 1
                    weighted_score += self.weights[class_name]
                    total_objects += 1

                # Occupation zone (approximation)
                box_area = max((x2 - x1) * (y2 - y1), 0)
                occupied_area += box_area

        occupancy_ratio = occupied_area / frame_area if frame_area > 0 else 0

        congestion_level = self._get_congestion_level(
            weighted_score,
            occupancy_ratio
        )

        print("Counts:", counts)
        print("Weighted score:", weighted_score)
        print("Occupancy:", occupancy_ratio)
        print("Congestion:", congestion_level)

        return {
            "vehicle_count": total_objects,
            "counts": counts,
            "weighted_score": round(weighted_score, 2),
            "occupancy_ratio": round(occupancy_ratio, 3),
            "congestion_level": congestion_level,
            "detections": detections,
        }

    def _get_congestion_level(self, score, occupancy):
        # logique intelligente combinée

        if score > 20 or occupancy > 0.45:
            return "BLOCKED"
        elif score > 12 or occupancy > 0.25:
            return "HEAVY"
        elif score > 5 or occupancy > 0.10:
            return "MODERATE"
        else:
            return "FLUID"


detector = TrafficDetector()