import sys
import cv2
from ai_model.detector import TrafficDetector
from ai_model import detector as detector_module

print("Module detector chargé depuis :", detector_module.__file__)

detector = TrafficDetector()

video_path = "traffic.mp4"
cap = cv2.VideoCapture(video_path)

if not cap.isOpened():
    print(f"❌ Impossible d'ouvrir la vidéo : {video_path}")
    sys.exit(1)

print(f"📐 Backend OpenCV : {cap.getBackendName()}")
print("🎬 Analyse en cours... Appuyez sur 'q' pour quitter")

colors = {
    "FLUID": (0, 255, 0),
    "MODERATE": (0, 255, 255),
    "HEAVY": (0, 165, 255),
    "BLOCKED": (0, 0, 255),
}

frame_idx = 0
none_frames = 0

try:
    while True:
        ret, frame = cap.read()

        if not ret:
            break

        frame_idx += 1
        if frame is None:
            none_frames += 1
            print(f"Frame #{frame_idx} ignorée (None malgré ret=True)")
            continue

        if frame_idx <= 3:
            print(
                f"Frame #{frame_idx} -> type={type(frame)}, "
                f"shape={getattr(frame, 'shape', 'N/A')}, "
                f"dtype={getattr(frame, 'dtype', 'N/A')}"
            )

        try:
            result = detector.analyze_frame(frame)
        except Exception as e:
            print(f"Erreur frame #{frame_idx}:", type(e).__name__, e)
            continue

        for det in result["detections"]:
            x1, y1, x2, y2 = map(int, det["bbox"])
            label = f"{det['class']} {det['confidence']:.2f}"

            cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
            cv2.putText(
                frame,
                label,
                (x1, y1 - 5),
                cv2.FONT_HERSHEY_SIMPLEX,
                0.5,
                (0, 255, 0),
                2,
            )

        level = result["congestion_level"]
        count = result["vehicle_count"]
        color = colors.get(level, (255, 255, 255))

        cv2.putText(
            frame,
            f"Vehicules: {count}",
            (10, 30),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.8,
            color,
            2,
        )

        cv2.putText(
            frame,
            f"Congestion: {level}",
            (10, 60),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.8,
            color,
            2,
        )

        cv2.imshow("Test IA Trafic", frame)

        if cv2.waitKey(1) & 0xFF == ord("q"):
            break

finally:
    cap.release()
    cv2.destroyAllWindows()
    print(f"✅ Terminé ({frame_idx} frames traitées, {none_frames} ignorées car None)")