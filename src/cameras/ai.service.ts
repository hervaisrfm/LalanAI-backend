import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class AiService {
  private aiUrl = 'http://localhost:8000';

  // =========================
  // IMAGE ANALYSIS (OK FORM-DATA)
  // =========================
  async analyzeImage(cameraId: number, imageBuffer: Buffer) {
    const FormData = require('form-data');
    const formData = new FormData();

    formData.append('camera_id', String(cameraId));
    formData.append('image', imageBuffer, {
      filename: 'frame.jpg',
      contentType: 'image/jpeg',
    });

    const res = await axios.post(`${this.aiUrl}/analyze`, formData, {
      headers: formData.getHeaders(),
    });

    return res.data;
  }

  // =========================
  // START VIDEO (x-www-form-urlencoded)
  // =========================
  async startVideo(cameraId: number) {
    const body = new URLSearchParams();
    body.append('camera_id', String(cameraId));

    const res = await axios.post(`${this.aiUrl}/analyze/start-video`, body, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    return res.data;
  }
  // =========================
  // STOP VIDEO (x-www-form-urlencoded)
  // =========================
  async stopVideo(cameraId: number) {
    const body = new URLSearchParams();
    body.append('camera_id', String(cameraId));

    const res = await axios.post(`${this.aiUrl}/analyze/stop-video`, body, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    return res.data;
  }
}
