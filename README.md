# TaskFlow – Mini Task Manager

**English** | [العربية](#taskflow--مدير-المهام-المصغر)

A simple, responsive task management web app built with plain HTML, CSS and JavaScript. It lets you add tasks, track them from *Pending* to *Completed*, and find them quickly with search and filters. No backend and no build step: everything runs in the browser and is saved with LocalStorage.

> Built as **Task 01 – Mini Task Manager** for the software team technical assessment.

## Live Demo

🔗 `https://taskflow-pink-psi.vercel.app`

## Screenshots

| Dashboard (desktop) | Mobile |
|---|---|
| ![Dashboard](screenshots/dashboard.png) | ![Mobile](screenshots/mobile.png) |

| Add / Edit task | Delete confirmation |
|---|---|
| ![Add task](screenshots/add-task.png) | ![Delete](screenshots/delete-confirm.png) |

| Empty state | Dark mode |
|---|---|
| ![Empty](screenshots/empty-state.png) | ![Dark](screenshots/dark-mode.png) |

## Features

**Dashboard**
- Total number of tasks, completed tasks, in-progress tasks and pending tasks.
- A progress bar showing the completion percentage.

**Add task**
- Title, description, priority (Low / Medium / High), status (Pending / In Progress / Completed) and due date.
- The title is required; a clear error message is shown if it is empty.

**Task management**
- Edit any task.
- Delete any task, with a confirmation dialog before deleting.
- Change a task's status directly from its card.
- Mark a task as completed with a checkbox (the title is struck through).

**Search & filter**
- Search tasks by title.
- Filter by status.
- Filter by priority.

**UI / UX**
- Responsive layout for mobile and desktop.
- Clear empty states: one when there are no tasks, and one when no task matches the search or filters (with a "Clear filters" button).
- Priority color on each card and a red "Overdue" label for late tasks.
- Toast messages after add, update and delete.
- Keyboard-friendly dialogs and visible focus styles.

**Extra additions**
- Dark mode (remembers your choice).
- Sort by newest, due date or priority.
- Overdue detection.

## Data persistence

Tasks are stored in the browser's `localStorage` under the key `taskflow.tasks.v1`, so they stay after refreshing the page. Every read and write is wrapped in `try/catch`, so the app doesn't crash if storage is unavailable.

## How to Run

No installation is needed.

**Option 1 – Open directly**
1. Clone the repository:
   ```bash
   git clone https://github.com/mariammostafa123-mm/taskflow-task-manager.git
   ```
2. Open the folder and double-click `index.html`.

**Option 2 – VS Code Live Server**
1. Open the folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.

## Project Structure

```
taskflow-task-manager/
├── index.html        # Page structure (dashboard, toolbar, dialogs)
├── css/
│   └── style.css     # Design tokens, layout, components, responsive rules
├── js/
│   └── app.js        # State, storage, rendering, events
├── screenshots/      # App screenshots used in this README
└── README.md
```

## How it works

- **State:** one `tasks` array holds all tasks. Each task has `id`, `title`, `description`, `priority`, `status`, `due` and `createdAt`.
- **Rendering:** a single `render()` function rebuilds the stats and the cards from the state after every change. User text is escaped before it is inserted into the page to prevent HTML injection.
- **Events:** card buttons use event delegation on the list container, so one listener handles edit, delete, status change and checkbox for every card.
- **Filtering:** `visibleTasks()` applies search, status filter, priority filter and sorting, and returns the list to render.
- **Persistence:** `save()` writes the array to `localStorage` after every change, and `load()` reads it when the page opens.
- **Dialogs:** the native `<dialog>` element is used for the add/edit form and for the delete confirmation.

## Tech Stack

HTML5 · CSS3 (custom properties, grid, flexbox, media queries) · Vanilla JavaScript (ES6) · LocalStorage · Git & GitHub · Vercel

## Why these choices

- **Vanilla JavaScript:** the app is small, so no framework is needed, and it keeps the code easy to read and explain.
- **LocalStorage:** the task does not allow a backend, and LocalStorage is enough for a single user's tasks.
- **Native `<dialog>`:** it gives focus handling and the Escape key for free, with less code.
- **CSS variables:** colors live in one place, which made dark mode a small change.

## AI Usage

I used **Claude** (Anthropic) to generate the first version of the code. After that I reviewed it, tested every feature myself, and made sure I understand each part so I can explain and modify it.

## Team Contribution

`Maryam Mostafa: used Claude to generate the first version, then reviewed and tested every feature, split the code into HTML/CSS/JS files, organized the Git commits, and deployed the project on Vercel.`

## Challenges

`- Splitting the single file into separate HTML, CSS and JS files, then fixing the file links so the styles and scripts load.
- Fixing the remote URL in Git after leaving a placeholder username in it.
- Connecting the GitHub repository to Vercel so every push deploys automatically.
- Renaming the screenshots folder so the README images show correctly.` (for example: separating the single file into HTML/CSS/JS files and fixing the file links, handling the empty state when filters return nothing, keeping data after refresh).

## Future Improvements

- Drag and drop between status columns.
- Export and import tasks as a JSON file.
- Task categories and tags.

---

<div dir="rtl">

# TaskFlow – مدير المهام المصغر

[English](#taskflow--mini-task-manager) | **العربية**

تطبيق ويب بسيط ومتجاوب لإدارة المهام، مبني بـ HTML و CSS و JavaScript بدون أي مكتبات. بيسمح للمستخدم يضيف مهام ويتابعها من حالة "قيد الانتظار" لحد "مكتملة"، ويدوّر عليها بسرعة بالبحث والفلاتر. مفيش Backend ولا خطوات تثبيت: كل حاجة بتشتغل في المتصفح والبيانات بتتحفظ في LocalStorage.

> تم تنفيذه كـ **Task 01 – Mini Task Manager** ضمن التقييم الفني لفريق السوفت وير.

## رابط التطبيق

🔗 `https://taskflow-pink-psi.vercel.app`

## صور من التطبيق

الصور موجودة في فولدر `screenshots/`: الـ Dashboard، وشكل الموبايل، ونافذة إضافة المهمة، ورسالة تأكيد الحذف، وحالة عدم وجود مهام، والوضع الداكن.

## المميزات

**لوحة التحكم (Dashboard)**
- إجمالي عدد المهام، والمهام المكتملة، والمهام قيد التنفيذ، والمهام قيد الانتظار.
- شريط تقدم بيعرض نسبة الإنجاز.

**إضافة مهمة**
- العنوان، والوصف، والأولوية (منخفضة / متوسطة / عالية)، والحالة (Pending / In Progress / Completed)، وتاريخ الاستحقاق.
- العنوان إجباري، ولو فاضي بتظهر رسالة خطأ واضحة.

**إدارة المهام**
- تعديل أي مهمة.
- حذف أي مهمة مع نافذة تأكيد قبل الحذف.
- تغيير حالة المهمة من الكارت مباشرة.
- تمييز المهمة كمكتملة بـ Checkbox (العنوان بيتشطب).

**البحث والفلترة**
- البحث عن مهمة بالعنوان.
- التصفية حسب الحالة.
- التصفية حسب الأولوية.

**تجربة الاستخدام**
- تصميم متجاوب بيشتغل على الموبايل والكمبيوتر.
- رسالة واضحة لما مفيش مهام، ورسالة تانية لما مفيش مهمة بتطابق البحث أو الفلتر (مع زر "Clear filters").
- لون لكل أولوية على الكارت، وعلامة حمراء "Overdue" للمهام المتأخرة.
- رسائل تأكيد صغيرة بعد الإضافة والتعديل والحذف.
- نوافذ سهلة الاستخدام بالكيبورد، وتمييز واضح للعنصر المحدد.

**إضافات مني**
- الوضع الداكن (Dark Mode) وبيفتكر اختيارك.
- الترتيب حسب الأحدث أو تاريخ الاستحقاق أو الأولوية.
- اكتشاف المهام المتأخرة.

## حفظ البيانات

المهام بتتحفظ في `localStorage` بالمتصفح تحت مفتاح `taskflow.tasks.v1`، فبتفضل موجودة بعد عمل Refresh. وكل عملية قراءة وكتابة جوا `try/catch` عشان التطبيق ميوقفش لو التخزين مش متاح.

## طريقة التشغيل

مفيش حاجة لازم تتثبت.

**الطريقة الأولى: فتح مباشر**
1. اعملي Clone للمشروع:
   ```bash
   git clone https://github.com/mariammostafa123-mm/taskflow-task-manager.git
   ```
2. افتحي الفولدر واعملي دبل كليك على `index.html`.

**الطريقة التانية: Live Server في VS Code**
1. افتحي الفولدر في VS Code.
2. نزّلي إضافة **Live Server**.
3. كليك يمين على `index.html` ← **Open with Live Server**.

## هيكل المشروع

```
taskflow-task-manager/
├── index.html        # هيكل الصفحة (الداشبورد، الفلاتر، النوافذ)
├── css/
│   └── style.css     # الألوان والتصميم والـ Responsive
├── js/
│   └── app.js        # الحالة، التخزين، العرض، الأحداث
├── screenshots/      # صور التطبيق
└── README.md
```

## فكرة التنفيذ

- **الحالة (State):** مصفوفة واحدة اسمها `tasks` فيها كل المهام، وكل مهمة فيها `id` و `title` و `description` و `priority` و `status` و `due` و `createdAt`.
- **العرض (Rendering):** دالة `render()` واحدة بتعيد بناء الإحصائيات والكروت من الحالة بعد أي تغيير. والنصوص اللي بيكتبها المستخدم بتتعمل لها Escape قبل ما تتحط في الصفحة، عشان نمنع حقن HTML.
- **الأحداث (Events):** أزرار الكارت بتستخدم Event Delegation على الحاوية، فـ Listener واحد بيتعامل مع التعديل والحذف وتغيير الحالة والـ Checkbox لكل الكروت.
- **الفلترة:** دالة `visibleTasks()` بتطبق البحث وفلتر الحالة وفلتر الأولوية والترتيب، وبترجّع القائمة اللي هتتعرض.
- **التخزين:** دالة `save()` بتكتب المصفوفة في `localStorage` بعد كل تغيير، ودالة `load()` بتقراها لما الصفحة تفتح.
- **النوافذ:** استخدمت عنصر `<dialog>` الجاهز في المتصفح لنافذة الإضافة/التعديل ولنافذة تأكيد الحذف.

## التقنيات المستخدمة

HTML5 · CSS3 (Variables, Grid, Flexbox, Media Queries) · JavaScript (ES6) · LocalStorage · Git و GitHub · Vercel

## ليه اخترت كده؟

- **JavaScript بدون مكتبات:** المشروع صغير فمش محتاج Framework، وكمان الكود بيبقى أسهل في القراءة والشرح.
- **LocalStorage:** التاسك مش بيسمح بـ Backend، وLocalStorage كفاية لمهام مستخدم واحد.
- **عنصر `<dialog>`:** بيدّي التحكم في الفوكس وزرار Escape جاهزين وبكود أقل.
- **متغيرات CSS:** الألوان في مكان واحد، فالوضع الداكن كان تعديل بسيط.

## استخدام الذكاء الاصطناعي

استخدمت **Claude** (من Anthropic) لتوليد النسخة الأولى من الكود. بعد كده راجعته وجربت كل Feature بنفسي، وفهمت كل جزء فيه عشان أقدر أشرحه وأعدّل عليه.

## مساهمتي في الفريق

`مريم مصطفى: استخدمت Claude في النسخة الأولى من الكود، وبعدين راجعت وجربت كل Feature، وقسمت الكود لملفات HTML و CSS و JS، ونظمت الـ Commits، ونشرت المشروع على Vercel.`

## التحديات

`-- فصل الملف الواحد لملفات HTML و CSS و JS، وإصلاح روابط الملفات عشان التصميم والكود يشتغلوا.
- تصليح رابط الـ remote في Git بعد ما كان فيه اسم مستخدم تجريبي.
- ربط الـ Repository بـ Vercel عشان أي Push يتنشر لوحده.
- تغيير اسم فولدر الصور عشان الصور تظهر صح في الـ README.` (مثلًا: فصل الملف الواحد لـ HTML و CSS و JS وإصلاح روابط الملفات، والتعامل مع حالة عدم وجود نتائج بعد الفلترة، وحفظ البيانات بعد الـ Refresh).

## تطويرات مستقبلية

- السحب والإفلات بين أعمدة الحالات.
- تصدير واستيراد المهام كملف JSON.
- تصنيفات وTags للمهام.

</div>
