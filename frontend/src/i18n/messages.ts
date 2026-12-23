export type Locale = 'en' | 'es' | 'ar'

export const LOCALES: { code: Locale; label: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'en', label: 'English', dir: 'ltr' },
  { code: 'es', label: 'Español', dir: 'ltr' },
  { code: 'ar', label: 'العربية', dir: 'rtl' },
]

const en = {
  brand: 'Universal Testing Platform',
  homeTitle: 'Practice labs',
  tagline: 'Focused pages for UI automation drills.',
  categories: 'Categories',
  search: 'Search topics',
  findTopic: 'Find a topic',
  practiceTopics: 'Related topics',
  allExercises: 'All topics',
  expected: 'Expected',
  reset: 'Reset',
  noMatches: 'No topics match.',
  language: 'Language',
  topicsLabel: 'topics',
  exerciseLabel: 'exercise',
  exercisesLabel: 'exercises',
  notFound: 'Topic not found',
  notFoundLede: 'No practice topic matches this hash.',
  disclaimer:
    'Universal Testing Platform is an independent educational practice lab. It is not affiliated with any other practice site.',
}

export type Messages = typeof en

export const MESSAGES: Record<Locale, Messages> = {
  en,
  es: {
    ...en,
    brand: 'Universal Testing Platform',
    homeTitle: 'Laboratorios de práctica',
    tagline: 'Páginas concretas para practicar automatización de interfaz.',
    categories: 'Categorías',
    search: 'Buscar temas',
    findTopic: 'Buscar un tema',
    practiceTopics: 'Temas relacionados',
    allExercises: 'Todos los temas',
    expected: 'Esperado',
    reset: 'Restablecer',
    noMatches: 'Ningún tema coincide.',
    language: 'Idioma',
    topicsLabel: 'temas',
    exerciseLabel: 'ejercicio',
    exercisesLabel: 'ejercicios',
    notFound: 'Tema no encontrado',
    notFoundLede: 'Ningún tema de práctica coincide con este hash.',
    disclaimer:
      'Universal Testing Platform es un laboratorio educativo independiente. No está afiliado a ningún otro sitio de práctica.',
  },
  ar: {
    ...en,
    brand: 'Universal Testing Platform',
    homeTitle: 'مختبرات التدريب',
    tagline: 'صفحات مركزة لتدريبات أتمتة الواجهة.',
    categories: 'الفئات',
    search: 'ابحث',
    findTopic: 'ابحث عن موضوع',
    practiceTopics: 'موضوعات ذات صلة',
    allExercises: 'كل الموضوعات',
    expected: 'المتوقع',
    reset: 'إعادة',
    noMatches: 'لا نتائج.',
    language: 'اللغة',
    topicsLabel: 'موضوعات',
    exerciseLabel: 'تمرين',
    exercisesLabel: 'تمارين',
    notFound: 'الموضوع غير موجود',
    notFoundLede: 'لا يوجد موضوع تدريب يطابق هذا المعرف.',
    disclaimer:
      'منصة الاختبار الشاملة مختبر تعليمي مستقل. وهي غير تابعة لأي موقع تدريب آخر.',
  },
}
