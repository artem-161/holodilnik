import type { FirebaseOptions } from 'firebase/app'

/**
 * Настройки проекта Firebase (Консоль Firebase → ⚙️ Настройки проекта → Ваши приложения → Web → firebaseConfig).
 * Это не секрет: ключ веб-приложения Firebase публичный, данные защищают правила Firestore (firestore.rules).
 * Пока здесь null — приложение работает только на этом устройстве, без синхронизации.
 */
export const firebaseConfig: FirebaseOptions | null = null
