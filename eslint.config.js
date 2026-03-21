import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';
import prettier from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import';
import simpleImportSort from 'eslint-plugin-simple-import-sort';

export default defineConfig([
  globalIgnores(['dist', 'node_modules', 'build', 'coverage', '*.log']),
  
  // Базовые настройки для всех TypeScript файлов
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      tseslint.configs.stylisticTypeChecked,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    plugins: {
      react,
      'jsx-a11y': jsxA11y,
      import: importPlugin,
      'simple-import-sort': simpleImportSort,
    },
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
        ecmaFeatures: {
          jsx: true,
        },
      },
      ecmaVersion: 2023,
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
      'import/resolver': {
        typescript: {
          alwaysTryTypes: true,
          project: ['./tsconfig.node.json', './tsconfig.app.json'],
        },
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
        },
      },
    },
    rules: {
      // Prettier правила (не конфликтуют с ESLint)
      ...prettier.rules,
      
      // React правила
      'react/react-in-jsx-scope': 'off', // Не нужно с React 17+
      'react/prop-types': 'off', // Используем TypeScript
      'react/display-name': 'off',
      'react/jsx-uses-react': 'off',
      'react/jsx-uses-vars': 'error',
      'react/jsx-key': ['error', { checkFragmentShorthand: true }],
      
      // React Hooks правила (уже подключены через extends)
      
      // TypeScript правила (переопределяем)
      '@typescript-eslint/no-unused-vars': ['warn', { 
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_' 
      }],
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-non-null-assertion': 'warn',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/await-thenable': 'error',
      
      // Правила для JSX и Emotion
      'jsx-quotes': ['error', 'prefer-single'],
      
      // Правила для импортов (полезно для Redux Saga)
      'simple-import-sort/imports': ['error', {
        groups: [
          // React и основные пакеты
          ['^react', '^@?\\w'],
          // Внутренние алиасы (если используете @/ или другие)
          ['^(@|components|pages|hooks|utils|store|sagas|services|api)(/.*|$)'],
          // Родительские импорты
          ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
          // Локальные импорты
          ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
          // Стили и типы
          ['^.+\\.?(css|less|scss|sass)$'],
          ['^.+\\u0000$'],
        ],
      }],
      'simple-import-sort/exports': 'error',
      
      // Import правила
      'import/first': 'error',
      'import/no-duplicates': 'error',
      'import/no-unresolved': 'error',
      'import/no-named-as-default': 'warn',
      'import/extensions': ['error', 'ignorePackages', {
        js: 'never',
        jsx: 'never',
        ts: 'never',
        tsx: 'never',
      }],
      
      // Accessibility правила для Ant Design компонентов
      'jsx-a11y/alt-text': ['warn', {
        elements: ['img', 'object', 'area', 'input[type="image"]'],
      }],
      'jsx-a11y/aria-props': 'warn',
      'jsx-a11y/aria-proptypes': 'warn',
      'jsx-a11y/aria-unsupported-elements': 'warn',
      'jsx-a11y/role-has-required-aria-props': 'warn',
      'jsx-a11y/role-supports-aria-props': 'warn',
      'jsx-a11y/no-redundant-roles': 'warn',
      'jsx-a11y/anchor-is-valid': ['warn', { aspects: ['noHref', 'invalidHref'] }],
      
      // Стилистические правила
      quotes: ['error', 'single', { 
        avoidEscape: true, 
        allowTemplateLiterals: true 
      }],
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-debugger': 'warn',
      
      // Отключаем правила, которые могут конфликтовать
      'no-unused-vars': 'off', // Используем @typescript-eslint/no-unused-vars
      'no-undef': 'off', // TypeScript это обрабатывает
    },
  },
  
  // Отдельные настройки для конфигурационных файлов
  {
    files: ['**/*.config.{js,ts}', '.eslintrc.{js,cjs}'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
      parserOptions: {
        project: null, // Не проверяем типы в конфигах
      },
    },
    rules: {
      '@typescript-eslint/no-var-requires': 'off',
      'no-undef': 'off',
    },
  },
]);