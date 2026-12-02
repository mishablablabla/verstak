import type { Level } from '../ui/course-card/course-card';

export interface Step {
  title: string;
  theory: string;
  task: string;
  starter: string;
  /** Регулярний вираз, який має знайтися у відповіді учня. */
  expect: string;
  hint: string;
}

export interface Course {
  slug: string;
  title: string;
  summary: string;
  outcome: string;
  level: Level;
  hours: number;
  price: string;
  cover: string;
  coverAlt: string;
  steps: Step[];
}

const art = {
  code: ['img/cover-code.svg', 'Схематичне зображення: кутові дужки та похила риска на міліметровому папері'],
  data: ['img/cover-data.svg', 'Схематичне зображення: чотири стовпчики різної висоти на міліметровому папері'],
  design: ['img/cover-design.svg', 'Схематичне зображення: квадрат, коло та діагональна лінія на міліметровому папері'],
  term: ['img/cover-term.svg', 'Схематичне зображення: вікно термінала з командним рядком'],
} as const;

export const COURSES: Course[] = [
  {
    slug: 'persha-storinka',
    title: 'Перша сторінка з нуля',
    summary: 'Збираєте власну візитку: структура HTML, стилі, адаптивна сітка.',
    outcome: 'Адаптивна сторінка-візитка, яку можна показати роботодавцю.',
    level: 'Старт', hours: 5, price: 'Безкоштовно', cover: art.code[0], coverAlt: art.code[1],
    steps: [
      { title: 'Скелет документа', theory: 'Кожна сторінка починається з <!doctype html> і розділів <head> та <body>.', task: 'Додайте заголовок першого рівня з вашим іменем.', starter: '<body>\n  \n</body>', expect: '<h1[^>]*>\\s*\\S+', hint: 'Використайте тег <h1>Ім’я</h1>.' },
      { title: 'Смислові теги', theory: 'Теги <header>, <main>, <footer> описують роль блоку, а не вигляд.', task: 'Обгорніть основний вміст у <main>.', starter: '<h1>Ім’я</h1>\n<p>Коротко про себе</p>', expect: '<main[\\s\\S]*</main>', hint: 'Відкривайте <main> перед заголовком і закривайте після абзацу.' },
      { title: 'Перше правило CSS', theory: 'CSS-правило складається з селектора та блоку властивостей.', task: 'Задайте для h1 колір #b93c0b.', starter: 'h1 {\n  \n}', expect: 'color\\s*:\\s*#b93c0b', hint: 'Напишіть color: #b93c0b; усередині фігурних дужок.' },
    ],
  },
  {
    slug: 'git-bez-paniky',
    title: 'Git без паніки',
    summary: 'Коміти, гілки та відкат помилок на прикладі навчального репозиторію.',
    outcome: 'Впевнено працюєте з гілками й повертаєте випадково зламане.',
    level: 'Старт', hours: 4, price: 'Безкоштовно', cover: art.term[0], coverAlt: art.term[1],
    steps: [
      { title: 'Перший коміт', theory: 'Коміт — знімок змін із коротким поясненням «що і навіщо».', task: 'Додайте всі файли в індекс і створіть коміт з повідомленням.', starter: '# ваші команди\n', expect: 'git add[\\s\\S]*git commit\\s+-m', hint: 'git add . а потім git commit -m "…"' },
      { title: 'Гілка для експерименту', theory: 'Гілка — безпечне місце, де можна ламати, не чіпаючи основну лінію.', task: 'Створіть гілку feature/card і перейдіть на неї однією командою.', starter: '# ваші команди\n', expect: 'git (checkout\\s+-b|switch\\s+-c)\\s+feature/card', hint: 'Підійде git switch -c feature/card.' },
      { title: 'Скасування', theory: 'Помилковий коміт не потрібно видаляти: його можна скасувати новим комітом.', task: 'Скасуйте останній коміт, зберігши історію.', starter: '# ваші команди\n', expect: 'git revert', hint: 'git revert HEAD створить коміт-скасування.' },
    ],
  },
  {
    slug: 'sql-na-danykh',
    title: 'SQL на живих даних',
    summary: 'Вибірки, фільтри, об’єднання таблиць на реальному наборі замовлень.',
    outcome: 'Відповідаєте на бізнес-питання запитами до бази.',
    level: 'Середній', hours: 8, price: '490 ₴', cover: art.data[0], coverAlt: art.data[1],
    steps: [
      { title: 'SELECT і WHERE', theory: 'SELECT обирає колонки, WHERE залишає лише рядки, що підходять.', task: 'Виберіть імена клієнтів із міста Харків.', starter: '-- таблиця customers(name, city)\n', expect: 'select[\\s\\S]*from\\s+customers[\\s\\S]*where[\\s\\S]*(Харків|Kharkiv)', hint: 'WHERE city = \'Харків\'.' },
      { title: 'Агрегати', theory: 'COUNT, SUM, AVG стискають багато рядків в одне число.', task: 'Порахуйте кількість замовлень.', starter: '-- таблиця orders(id, total)\n', expect: 'count\\s*\\(', hint: 'SELECT COUNT(*) FROM orders;' },
      { title: 'JOIN', theory: 'JOIN з’єднує таблиці за спільним ключем.', task: 'З’єднайте orders і customers за customer_id.', starter: '-- orders(customer_id), customers(id, name)\n', expect: 'join\\s+customers[\\s\\S]*on', hint: 'JOIN customers ON orders.customer_id = customers.id' },
    ],
  },
  {
    slug: 'python-skrypty',
    title: 'Python: скрипти для щоденних справ',
    summary: 'Автоматизуємо рутину: файли, текст, прості звіти.',
    outcome: 'Три корисні скрипти, які економлять час щотижня.',
    level: 'Старт', hours: 6, price: 'Безкоштовно', cover: art.code[0], coverAlt: art.code[1],
    steps: [
      { title: 'Змінні та вивід', theory: 'print() виводить значення, змінна зберігає його під іменем.', task: 'Збережіть ім’я у змінну name і виведіть привітання.', starter: '# ваш код\n', expect: 'name\\s*=[\\s\\S]*print\\s*\\(', hint: 'name = "Ада"\\nprint("Привіт,", name)' },
      { title: 'Цикл', theory: 'for проходить по кожному елементу послідовності.', task: 'Виведіть числа від 1 до 5.', starter: '# ваш код\n', expect: 'for\\s+\\w+\\s+in\\s+range\\s*\\(', hint: 'for i in range(1, 6): print(i)' },
      { title: 'Читання файлу', theory: 'Менеджер with сам закриває файл.', task: 'Прочитайте файл notes.txt.', starter: '# ваш код\n', expect: 'with\\s+open\\s*\\(', hint: 'with open("notes.txt") as f: text = f.read()' },
    ],
  },
  {
    slug: 'dostupnist',
    title: 'Доступність інтерфейсів',
    summary: 'Семантика, контраст, клавіатура: робимо сайти придатними для всіх.',
    outcome: 'Перевірений за чек-листом WCAG AA компонент.',
    level: 'Середній', hours: 5, price: '390 ₴', cover: art.design[0], coverAlt: art.design[1],
    steps: [
      { title: 'Кнопка, а не div', theory: 'Нативний <button> вже вміє фокус, Enter і Space.', task: 'Замініть клікабельний div на кнопку.', starter: '<div onclick="save()">Зберегти</div>', expect: '<button[^>]*>[\\s\\S]*Зберегти', hint: '<button type="button" onclick="save()">Зберегти</button>' },
      { title: 'Підпис поля', theory: 'Кожне поле має пов’язаний <label>.', task: 'Підпишіть поле електронної пошти.', starter: '<input id="email" type="email">', expect: '<label[^>]*for\\s*=\\s*["\']email["\']', hint: '<label for="email">Пошта</label>' },
      { title: 'Альтернативний текст', theory: 'alt описує зміст зображення для тих, хто його не бачить.', task: 'Додайте alt до зображення.', starter: '<img src="chart.png">', expect: 'alt\\s*=\\s*["\'][^"\']+["\']', hint: 'alt="Графік продажів за рік"' },
    ],
  },
  {
    slug: 'angular-komponenty',
    title: 'Angular: компоненти на практиці',
    summary: 'Будуємо бібліотеку компонентів із сигналами, входами та Storybook.',
    outcome: 'Власний UI-kit з документацією станів.',
    level: 'Просунутий', hours: 12, price: '890 ₴', cover: art.design[0], coverAlt: art.design[1],
    steps: [
      { title: 'Вхід компонента', theory: 'input() оголошує параметр, який передає батьківський шаблон.', task: 'Оголосіть обов’язковий вхід title.', starter: '// у класі компонента\n', expect: 'input\\.required', hint: 'readonly title = input.required<string>();' },
      { title: 'Похідний стан', theory: 'computed() перераховується лише тоді, коли змінилися залежності.', task: 'Створіть computed, що залежить від сигналу count.', starter: 'const count = signal(0);\n', expect: 'computed\\s*\\(', hint: 'const double = computed(() => count() * 2);' },
      { title: 'Керований потік', theory: '@if і @for замінили *ngIf та *ngFor.', task: 'Виведіть список items через @for.', starter: '<ul>\n</ul>', expect: '@for\\s*\\([\\s\\S]*track', hint: '@for (item of items; track item.id) { <li>{{ item.name }}</li> }' },
    ],
  },
];

export const findCourse = (slug: string) => COURSES.find((c) => c.slug === slug);
