import axios from 'axios';
import * as fs from 'fs';
import FormData = require('form-data');
import { Utilisateur } from '../../utilisateur/entities/utilisateur.entity';

export interface RegisterFaceResponse {
  success: boolean;
  message?: string;
  userId?: string;
  encoding?: number[];
}

export interface VerifyFaceResponse {
  matched: boolean;
  userId?: string;
}

export class FaceMatchUtil {
  // ======================
  // REGISTER FACE
  // ======================
  static async registerFace(
    userId: string,
    imagePath: string,
  ): Promise<RegisterFaceResponse> {
    const form = new FormData();

    form.append('user_id', userId);
    form.append('file', fs.createReadStream(imagePath));

    const res = await axios.post<RegisterFaceResponse>(
      'http://localhost:5000/register-face',
      form,
      {
        headers: form.getHeaders(),
      },
    );

    return res.data;
  }

  // ======================
  // VERIFY FACE
  // ======================
  static async verifyFace(
    imagePath: string,
    users: Utilisateur[],
  ): Promise<VerifyFaceResponse> {
    const form = new FormData();

    form.append('file', fs.createReadStream(imagePath));
    form.append('users', JSON.stringify(users));

    const res = await axios.post<VerifyFaceResponse>(
      'http://localhost:5000/verify-face',
      form,
      {
        headers: form.getHeaders(),
      },
    );

    return res.data;
  }
}
