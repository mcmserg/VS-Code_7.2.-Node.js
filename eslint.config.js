import js from '@eslint/js';
import globals from 'globals';

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node, // Добавляет глобальные переменные Node.js (process, console и т.д.)
      },
    },
    rules: {
      'no-unused-vars': 'warn', // Предупреждение о неиспользуемых переменных
      'no-console': 'off', // Разрешаем console.log
      eqeqeq: 'error', // Требуем === вместо ==
      curly: 'error', // Требуем фигурные скобки для блоков
      indent: ['error', 2], // Отступ в 2 пробела
      quotes: ['error', 'single'], // Одинарные кавычки
      semi: ['error', 'always'], // Точка с запятой в конце
      'no-multi-spaces': 'error', // Проверка на лишние пробелы
    },
  },
];
