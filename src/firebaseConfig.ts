import type { FirebaseOptions } from 'firebase/app'

/**
 * Настройки проекта Firebase (Консоль Firebase → ⚙️ Настройки проекта → Ваши приложения → Web → firebaseConfig).
 * Это не секрет: ключ веб-приложения Firebase публичный, данные защищают правила Firestore (firestore.rules).
 */
export const firebaseConfig: FirebaseOptions | null = {
  apiKey: 'AIzaSyBQCZNMv4Y6_p4DHixUCN-dk0fx0TIagVE',
  authDomain: 'holodilnik-47d93.firebaseapp.com',
  projectId: 'holodilnik-47d93',
  storageBucket: 'holodilnik-47d93.firebasestorage.app',
  messagingSenderId: '37029095477',
  appId: '1:37029095477:web:1ce0cf20ad4d17f3c7297c',
}
