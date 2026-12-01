// eslint.config.js
import { defineConfig } from "eslint/config";

export default defineConfig([
  {
    files: ["**/*.js"],
    rules: {
      // Основные правила стиля кода, автоматически исправляемые при сохранении
      "semi": ["error", "always"],           // Требовать точку с запятой
      "quotes": ["error", "double"],         // Использовать двойные кавычки
      "prefer-const": "error",               // Предпочитать const, если переменная не переприсваивается
      "no-unused-vars": "warn",              // Предупреждать о неиспользуемых переменных
      "no-undef": "error",                   // Запрещать использование необъявленных переменных
      "eqeqeq": ["error", "always"],         // Требовать === вместо ==
      "curly": "error",                      // Требовать фигурные скобки для блоков
    },
  },
]);