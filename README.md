# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

## Старт работы
1. Разворачивание проекта
    #### Создание проекта с Vite и TypeScript
    ```yarn create vite my-app --template react-ts```

    #### Переход в директорию проекта
    ```cd my-app```

    #### Установка основных зависимостей
    ```yarn add antd @ant-design/icons @emotion/react @emotion/styled react-redux @reduxjs/toolkit redux-saga```

    #### Установка типов для разработки
    ```yarn add -D @types/react @types/react-dom @types/node```
2. Для запуска проекта
    #### Режим разработки
    ```yarn dev```

    #### Сборка проекта
    ```yarn build```

    #### Предпросмотр собранного проекта
    ```yarn preview```
3. Настройка Vite конфига для Emotion (В файле vite.config.ts)
   ```import { defineConfig } from 'vite'
      import react from '@vitejs/plugin-react'
      import path from 'path'

      export default defineConfig({
        plugins: [
          react({
            jsxImportSource: '@emotion/react'
          })
        ],
        resolve: {
          alias: {
            '@': path.resolve(__dirname, './src'),
          },
        },
      }) 
      ```
4. Установка дополнительных пакетов
   ```
    yarn add -D \
    eslint-plugin-react \
    eslint-plugin-jsx-a11y \
    eslint-plugin-import \
    eslint-plugin-simple-import-sort \
    eslint-config-prettier \
    eslint-import-resolver-typescript // !Для работы import/resolver с TypeScript
    ```
5. Файл eslint config для текущего стека
   ```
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
        files: ['**/*.{ts,tsx}'],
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
          ecmaVersion: 2020,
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
    ```
6. Обновление prettier.config.js (Этот файл в итоге удалил, настройку смотри ниже)
    ```
    module.exports = {
      singleQuote: true,
      jsxSingleQuote: true,
      trailingComma: 'es5',
      tabWidth: 2,
      semi: true,
      printWidth: 100,
      bracketSpacing: true,
      bracketSameLine: false,
      arrowParens: 'always',
    };
    ```
7. Для VSCode (.vscode/settings.json):
    ```
    { "eslint.validate": [
        "javascript",
        "javascriptreact",
        "typescript",
        "typescriptreact"
      ],
      "editor.codeActionsOnSave": {
        "source.fixAll.eslint": true
      },
      "typescript.tsdk": "node_modules/typescript/lib",
    };
    ```
8. Обновление tsconfig файлов:
    ```
    {
      "compilerOptions": {
        "tsBuildInfoFile": "./node_modules/.tmp/tsconfig.app.tsbuildinfo",
        "target": "ES2020",
        "useDefineForClassFields": true,
        "lib": ["ES2020", "DOM", "DOM.Iterable"],
        "module": "ESNext",
        "skipLibCheck": true,
        "moduleResolution": "bundler",
        "allowImportingTsExtensions": true,
        "resolveJsonModule": true,
        "isolatedModules": true,
        "moduleDetection": "force",
        "noEmit": true,
        "jsx": "react-jsx",
        "jsxImportSource": "@emotion/react",
        "strict": true,
        "noUnusedLocals": false,
        "noUnusedParameters": false,
        "noFallthroughCasesInSwitch": true,
        "noUncheckedSideEffectImports": true,
        "baseUrl": ".",
        "paths": {
          "@/*": ["src/*"]
        }
      },
      "include": ["src"]
    };
    ```
9. Подробные пояснения ESLint конфигурации
    #### Общая структура
    ```
    export default defineConfig([
      globalIgnores(['dist', 'node_modules', ...]), // Файлы, которые ESLint игнорирует
      { ... }, // Основные правила для TypeScript файлов
      { ... }, // Отдельные правила для конфигурационных файлов
    ]);
    ```
10. Импорты плагинов
    ```
    import js from '@eslint/js';
    ```
    **Что делает:** Базовые правила ESLint (например, запрет неиспользуемых переменных)
    **Зачем нужен:** Обеспечивает фундаментальные проверки JavaScript кода.  
    ___
    ```
    import globals from 'globals';
    ```
    **Что делает:** Предоставляет списки глобальных переменных для разных сред (браузер, Node.js)
    **Зачем нужен:** Чтобы ESLint не ругался на window, document, process и т.д.
    ___
    ```
    import react from 'eslint-plugin-react';
    ```
    **Что делает:** Добавляет правила специфичные для React
    **Зачем нужен:** Проверяет правильность использования React (например, ключи в списках)
    ___

    ```
    import reactHooks from 'eslint-plugin-react-hooks';
    ```
    **Что делает:** Правила для React Hooks
    **Зачем нужен:** Следит за правилами хуков (не вызывать хуки в циклах, условиях)
    ___

    ```
    import reactRefresh from 'eslint-plugin-react-refresh';
    ```
    **Что делает:** Поддержка Fast Refresh для Vite
    **Зачем нужен:** Обеспечивает правильную работу горячей перезагрузки
    ___
    ```
    import jsxA11y from 'eslint-plugin-jsx-a11y';
    ```
    **Что делает:** Проверка доступности (accessibility)
    **Зачем нужен:** Помогает делать сайты доступными для людей с ограниченными возможностями
    ___
    ```
    import tseslint from 'typescript-eslint';
    ```
    **Что делает:** Интеграция TypeScript с ESLint
    **Зачем нужен:** Добавляет проверки типов и TypeScript-специфичные правила
    ___
    ```
    import prettier from 'eslint-config-prettier';
    ```
    **Что делает:** Отключает правила ESLint, конфликтующие с Prettier
    **Зачем нужен:** Чтобы форматирование кода не конфликтовало с линтером
    ___
    ```
    import importPlugin from 'eslint-plugin-import';
    ```
    **Что делает:** Правила для работы с импортами
    **Зачем нужен:** ОПроверяет правильность путей импорта, наличие файлов
    ___
    ```
    import simpleImportSort from 'eslint-plugin-simple-import-sort';
    ```
    **Что делает:** Автоматическая сортировка импортов
    **Зачем нужен:** Поддерживает порядок в импортах (особенно важно в больших проектах с Redux Saga)
11. Базовые настройки
    ```
    globalIgnores(['dist', 'node_modules', 'build', 'coverage', '*.log'])
    ```
    dist: Папка со сборкой проекта
    node_modules: Зависимости проекта
    build: Папка для production сборки
    coverage: Отчеты о покрытии тестами
    *.log: Лог-файлы
12. Основной блок конфигурации
    ```
    files: ['**/*.{ts,tsx}']
    ```  
    Проверять все TypeScript файлы в проекте
    ts - обычные TypeScript файлы
    tsx - TypeScript с JSX (React компоненты)
    ___
    ```
    extends: [
      js.configs.recommended,           // Базовые правила JS
      tseslint.configs.recommended,      // Рекомендуемые правила TypeScript
      tseslint.configs.stylisticTypeChecked, // Стилистические правила TypeScript
      reactHooks.configs.flat.recommended, // Правила React Hooks
      reactRefresh.configs.vite,         // Правила для Vite React Refresh
    ]
    ```
    **js.configs.recommended** - базовые правила:
      * Запрет неиспользуемых переменных
      * Запрет дублирования в объектах
      * Обязательная обработка промисов
    **tseslint.configs.recommended** - TypeScript правила:
      * Проверка типов
      * Запрет any
      * Проверка на null/undefined
    **tseslint.configs.stylisticTypeChecked** - стилистика:
      * Стиль функций
      * Использование интерфейсов vs типов
      * Стиль названий
    **reactHooks.configs.flat.recommended** - хуки:
      * Правила порядка хуков
      * Зависимости в useEffect
    ___
    ```
    plugins: {
      react,              // React специфичные правила
      'jsx-a11y': jsxA11y, // Доступность
      import: importPlugin, // Импорты
      'simple-import-sort': simpleImportSort, // Сортировка импортов
    }
    ```
    Плагины добавляют дополнительные правила и функциональность
    ___
    ```
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
        ecmaFeatures: { jsx: true }, // Включаем JSX
      },
      ecmaVersion: 2020, // Версия ECMAScript
      globals: {
        ...globals.browser, // Глобальные переменные браузера
        ...globals.node,    // Глобальные переменные Node.js
      },
    }
    ```
    * **project:** Указывает на tsconfig файлы для проверки типов
    * **ecmaFeatures:** Включает поддержку JSX
    * **ecmaVersion:** Какую версию JS использовать
    * **globals:** Какие глобальные переменные доступны
    ___
    ```
    settings: {
      react: { version: 'detect' }, // Автоопределение версии React
      'import/resolver': { // Как резолвить пути импортов
        typescript: {
          alwaysTryTypes: true,
          project: ['./tsconfig.node.json', './tsconfig.app.json'],
        },
      },
    }
    ```
13. Важные правила
    * **React правила**
      ```
      'react/react-in-jsx-scope': 'off' // Не требует import React from 'react'
      'react/prop-types': 'off' // Используем TypeScript для типов пропсов
      'react/jsx-key': ['error', { checkFragmentShorthand: true }] // Требует key в списках
      ```
    * **TypeScript правила**
      ```
      '@typescript-eslint/no-unused-vars': ['warn', { 
        argsIgnorePattern: '^_', // Игнорировать переменные начинающиеся с _
        varsIgnorePattern: '^_' 
      }]
      '@typescript-eslint/no-explicit-any': 'warn' // Предупреждать при использовании any
      '@typescript-eslint/no-floating-promises': 'error' // Запрещать незавершенные промисы
      ```
    * **Сортировка импортов**
      ```
      'simple-import-sort/imports': ['error', {
        groups: [
          ['^react', '^@?\\w'], // 1. Внешние библиотеки (react, antd, etc)
          ['^(@|components|pages)(/.*|$)'], // 2. Внутренние алиасы
          ['^\\.\\.(?!/?$)'], // 3. Родительские импорты (../)
          ['^\\./(?=.*/)'], // 4. Дочерние импорты (./)
          ['^.+\\.?(css|less)$'], // 5. Стили
        ]
      }]
      ```
      Это особенно важно для Redux Saga, чтобы saga файлы импортировались в правильном порядке
    * **Accessibility**
      ```
      'jsx-a11y/alt-text': ['warn', { // Требует alt текст для изображений
      elements: ['img', 'object', 'area', 'input[type="image"]'],
      }]
      'jsx-a11y/anchor-is-valid': ['warn', { // Проверяет валидность ссылок
        aspects: ['noHref', 'invalidHref']
      }]
      ```
14. Конфигурационные файлы
    ```
    {
      files: ['**/*.config.{js,ts}', '.eslintrc.{js,cjs}'],
      languageOptions: {
        globals: { ...globals.node }, // Только Node.js глобальные переменные
        parserOptions: { project: null }, // Отключаем проверку типов
      }
    }
    ```
    Особые правила для конфигов:
    * **project: null** - не проверять типы (так как это не часть основного проекта)
    * **node globals** - разрешить module.exports, require()
    * Специальные правила для конфигурационных файлов
15. Связь с текущим стеком
    **Ant Design**
      * `jsx-a11y` правила помогают делать компоненты Ant Design доступными
      * `import` правила проверяют правильность импорта компонентов
    **Emotion**
      * `react/jsx-uses-react` и `react/react-in-jsx-scope` отключены, так как Emotion работает иначе
      * JSX pragma настраивается в tsconfig (`jsxImportSource: "@emotion/react"`)
    **Redux Saga**
      * `simple-import-sort` помогает организовать импорты саг в правильном порядке
      * `no-floating-promises` важно для обработки эффектов саг
      * `@typescript-eslint/await-thenable` ппроверяет правильность await для эффектов
    **TypeScript**
      * Полная интеграция с проверкой типов
      * `tseslint.configs.stylisticTypeChecked` добавляет стилистические правила TypeScript
      * `project` указывает на ваши tsconfig файлы
    **Vite**
      * `reactRefresh.configs.vite` обеспечивает правильную работу Fast Refresh
      * `globalIgnores(['dist'])` игнорирует папку сборки
16. **Установка Prettier**
    ```
    yarn add -D --exact prettier
    ```
    **Создание конфигурационных файлов**
    **Файл .prettierrc (или .prettierrc.json)**
    ```
    {
      "semi": true,
      "singleQuote": true,
      "jsxSingleQuote": true,
      "tabWidth": 2,
      "trailingComma": "es5",
      "printWidth": 100,
      "bracketSpacing": true,
      "arrowParens": "always",
      "endOfLine": "lf"
    }
    ```
    **Файл .prettierignore**
    node_modules
    dist
    build
    coverage
    *.log
    .env
    .vscode
    .idea
    **Добавление скриптов в package.json**
    ```
    "scripts": {
      "format": "prettier --write \"src/**/*.{js,jsx,ts,tsx,json,css,scss,md}\"",
      "format:check": "prettier --check \"src/**/*.{js,jsx,ts,tsx,json,css,scss,md}\""
    }
    ```
    **Проверьте настройки VS Code**
    В файле `.vscode/settings.json:`
    ```
    {
      "editor.defaultFormatter": "esbenp.prettier-vscode",
      "editor.formatOnSave": true,
      "editor.codeActionsOnSave": {
        "source.fixAll": true,
        "source.fixAll.eslint": true
      },
      "prettier.requireConfig": true,
      "prettier.semi": true,           // Явное указание для Prettier
      "javascript.format.semicolons": "insert", // Для встроенного форматтера JS
      "typescript.format.semicolons": "insert"  // Для встроенного форматтера TS
    }
    ```
17. Проблема с автоподстановкой css свойств в объекты emotion решается установкой расширения vscode-styled-components
18. ово
