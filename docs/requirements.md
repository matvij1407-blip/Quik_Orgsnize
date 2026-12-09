## Загальна інформація
 
## Мета продукту
 
## Джерела вимог
 
 
## Functional requirements
 
### FR-001
Опис :
Система повинна дозволяти користувачу
додавати задачі.
 
Вхідні дані :
- назва завдання
- дедлайн
- пріоритет
 
правила :
- назва не повинна бути короткою
- дедлайн є обов'язковим
 
Результат :
Нове завдання відображається у списку
 
Пріоритет : Must have
 
### FR-002
Опис :
Система повинна дозволяти користувачу
переглядати задачі він найближчого дедлайну до найдовшого по наростаючій.
 
правила :
- Дедлайни мають бути трьох кольорів: зелений- дедлайн буде через 2-3 тижні, жовтий- дедлайн буде через 1 тиждень, червоний- дедлайн буде чере 6-1 день

Результат :
Список всіх задач
 
Пріоритет : Must have
 
 ### FR-003
Опис :
Система повинна дозволяти користувачу
обирати у вікні зі списком задач відповідні дедлайни і надавати любим дедлайнам позначку пріорітете(лампочку червного кольору).
 
Вхідні дані :
- назва завдання
- дедлайн
 
правила :
- Показувати всі задачі які входять у рамки введеного дедлайну
- Добавити вікно з пріорітетними задачами
- Дати змогу редагувати статус задачі : Добавити у пріорітет, виключити з категорії пріорітет
 
Результат :
Нове завдання відображається у списку
 
Пріоритет : Must have
 
Technical Requirements
Technology Stack
-HTML5
-CSS3
-Vanilla JavaScript
Architecture
-Client-side web application.
-No backend.
-Separation of structure, styling, and application logic.
-Data persistence using LocalStorage when required by the application functionality.
Project Structure
-index.html
-css/style.css
-js/script.js
-assets/
Technical Constraints
-Do not use React, Angular, or Vue.
-Do not use Bootstrap or Tailwind CSS.
-Do not use Node.js as a backend server.
-Do not use server-side databases.
-Do not use third-party libraries.
-Do not use external APIs.
Code Quality
-Follow the KISS (Keep It Simple, Stupid) principle.
-Follow the DRY (Don't Repeat Yourself) principle.
-Use clear and descriptive variable names.
-Organize application logic into functions.
-Avoid code duplication.
-Use semantic HTML.
-Ensure responsive design across different screen sizes.
