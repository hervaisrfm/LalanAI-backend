// src/common/types/api.types.ts

// ============================================
// ENUMS
// ============================================

export enum Role {
  USER = 'USER',
  POLICIER = 'POLICIER',
  COMMUNE = 'COMMUNE',
  ADMIN = 'ADMIN',
}

export enum CameraStatus {
  ACTIVE = 'ACTIVE',
  PANNE = 'PANNE',
  MAINTENANCE = 'MAINTENANCE',
}

export enum CongestionLevel {
  FAIBLE = 'FAIBLE',
  MOYEN = 'MOYEN',
  FORT = 'FORT',
  CRITIQUE = 'CRITIQUE',
}

export enum IncidentStatus {
  ACTIF = 'ACTIF',
  RESOLU = 'RESOLU',
}

export enum IncidentType {
  ACCIDENT = 'ACCIDENT',
  PANNE = 'PANNE',
  TRAVAUX = 'TRAVAUX',
  INONDATION = 'INONDATION',
  ROUTE_BLOQUEE = 'ROUTE_BLOQUEE',
  MANIFESTATION = 'MANIFESTATION',
}

// ============================================
// AUTH TYPES
// ============================================

export interface RegisterDto {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  role?: Role;
  ville_id?: number;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  access_token: string;
  user: UserResponse;
}

export interface UserResponse {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: Role;
  ville_id: number | null;
  ville: VilleResponse | null;
  date_creation: string;
}

// ============================================
// USER TYPES
// ============================================

export interface User {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  mot_de_passe: string;
  role: Role;
  ville_id: number | null;
  ville: Ville | null;
  date_creation: string;
  incidents?: Incident[];
  itineraireFavoris?: ItineraireFavori[];
  notifications?: Notification[];
  recherches?: RechercheTrajet[];
}

export interface CreateUserDto {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  role?: Role;
  ville_id?: number;
}

export interface UpdateUserDto {
  nom?: string;
  prenom?: string;
  email?: string;
  password?: string;
  role?: Role;
  ville_id?: number;
}

// ============================================
// CITY TYPES
// ============================================

export interface Ville {
  id: number;
  nom: string;
  pays: string;
  latitude: number | null;
  longitude: number | null;
  created_at: string;
  utilisateurs?: User[];
  routes?: Route[];
  cameras?: Camera[];
}

export interface VilleResponse {
  id: number;
  nom: string;
  pays: string;
  latitude: number | null;
  longitude: number | null;
  created_at: string;
}

export interface CreateVilleDto {
  nom: string;
  pays: string;
  latitude: number;
  longitude: number;
}

export interface UpdateVilleDto {
  nom?: string;
  pays?: string;
  latitude?: number;
  longitude?: number;
}

// ============================================
// ROUTE TYPES
// ============================================

export interface Route {
  id: number;
  nom: string;
  longueur_km: number | null;
  ville_id: number;
  ville: Ville;
  congestions: Congestion[];
  predictions: PredictionTrafic[];
}

// ============================================
// CAMERA TYPES
// ============================================

export interface Camera {
  id: number;
  nom: string;
  adresse: string | null;
  latitude: number | null;
  longitude: number | null;
  statut: CameraStatus;
  ville_id: number;
  ville: Ville;
  congestions: Congestion[];
}

// ============================================
// CONGESTION TYPES
// ============================================

export interface Congestion {
  id: number;
  route_id: number;
  camera_id: number;
  niveau: CongestionLevel;
  pourcentage: number;
  nb_vehicules: number | null;
  date_mesure: string;
  route: Route;
  camera: Camera;
}

// ============================================
// INCIDENT TYPES
// ============================================

export interface Incident {
  id: number;
  type: IncidentType;
  description: string | null;
  latitude: number;
  longitude: number;
  photo: string | null;
  statut: IncidentStatus;
  utilisateur_id: number;
  date_creation: string;
  utilisateur: User;
}

export interface CreateIncidentDto {
  type: IncidentType;
  description?: string;
  latitude: number;
  longitude: number;
  photo?: string;
}

// ============================================
// FAVORITE ROUTE TYPES
// ============================================

export interface ItineraireFavori {
  id: number;
  utilisateur_id: number;
  point_depart: string;
  point_arrivee: string;
  latitude_depart: number | null;
  longitude_depart: number | null;
  latitude_arrivee: number | null;
  longitude_arrivee: number | null;
  date_creation: string;
  utilisateur: User;
}

export interface CreateItineraireFavoriDto {
  point_depart: string;
  point_arrivee: string;
  latitude_depart?: number;
  longitude_depart?: number;
  latitude_arrivee?: number;
  longitude_arrivee?: number;
}

// ============================================
// NOTIFICATION TYPES
// ============================================

export interface Notification {
  id: number;
  utilisateur_id: number;
  titre: string;
  message: string;
  lu: boolean;
  date_envoi: string;
  utilisateur: User;
}

export interface CreateNotificationDto {
  utilisateur_id: number;
  titre: string;
  message: string;
}

// ============================================
// SEARCH HISTORY TYPES
// ============================================

export interface RechercheTrajet {
  id: number;
  utilisateur_id: number | null;
  depart: string;
  arrivee: string;
  date_recherche: string;
  utilisateur: User | null;
}

export interface CreateRechercheTrajetDto {
  depart: string;
  arrivee: string;
}

// ============================================
// PREDICTION TYPES
// ============================================

export interface PredictionTrafic {
  id: number;
  route_id: number;
  niveau_prevu: CongestionLevel;
  pourcentage_prevu: number | null;
  heure_prediction: string;
  date_generation: string;
  route: Route;
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ApiResponse<T = any> {
  data: T;
  message: string;
  statusCode: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
