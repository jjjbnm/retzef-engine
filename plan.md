# Retzef Engine — תכנית מוצר מעודכנת

## מטרה
Retzef Engine הוא סטודיו Web ויזואלי בסגנון Roblox Studio, שמרכז בניית אתרים, אפליקציות ומשחקים באותו workspace. ה‑PWA נפתח ישירות ב‑Retzef Studio, עם viewport תלת־ממדי, Hierarchy, Toolbox, Inspector, Script Workspace ומסייע AI.

## שלב v0.3 שהועבר
הסטודיו כולל viewport תלת־ממדי מדומה עם world grid, island, platform, palm tree ו‑spawn point; Explorer שמציג Scenes, Hierarchy ו‑Scripts; Toolbox עם נכסי Cube/Sphere/Nature/UI; בחירת Perspective/Top/Mobile; Inspector ל‑Transform/Appearance; מצב Play; ומסך AI Builder.

### Roblox Studio organization layer
הפריסה מאורגנת כמו Roblox Studio: סרגל עליון עם Games/Websites/Apps, Ribbon עם Home/Model/Test/View/Plugins וכלי Select/Move/Scale/Rotate/Part/Script/Asset, project strip נפרד, Explorer קבוע משמאל, viewport מרכזי, Inspector ו‑AI Builder מימין, status bar בתחתית ו‑Script Workspace שנפתח כשכבה מסודרת מעל הקנבס. הגבולות, הכיווניות והחלוקה נשמרים גם במסכים קטנים, שבהם הפאנלים הצדדיים מוסתרים וה‑viewport נשאר במרכז.

### Script Workspace
מערכת הסקריפטים נפתחת מתוך ה‑Explorer או מכפתור Scripts בכותרת, ומדמה סביבת עבודה כמו Roblox Studio: Script, LocalScript, ModuleScript, ServerScript ו‑ClientScript; רשימת קבצים; עורך עם מספרי שורות; Console/Problems/Output; Run/Save; ו‑Script AI. בחירת שפה מחליפה את קוד הדוגמה והמטא־דאטה של הקובץ.

השפות המוצגות בממשק הן: HTML, CSS, JavaScript, Python, TypeScript, Node.js, Java, C, C++, C#, Rust, PHP, Ruby, Swift, Kotlin, Go, Dart, Lua, GDScript, SQL, Assembly, npm, API ו‑Luau.

### קטלוג מודלים
הקובץ `model-catalog.json` נוצר מהקטלוג החי של Manus בתאריך 2026-10-08. הוא מציג רק מודלים מאומתים: `gpt-5-nano`, `gpt-5-mini`, `gpt-5`, `gpt-5.5`, `gemini-3-flash-preview`, `gemini-3.1-pro-preview`. שמות שהמשתמש הציע אך לא הוחזרו בקטלוג החי אינם מוצגים כזמינים. `Manus 1.0 Lite` מוצג ב‑AI Builder כברירת המחדל המבוקשת עם סטטוס Pending catalog, עד שהמודל יופיע בפועל בקטלוג.

### פעולות ממשק
כפתורי Ribbon מפעילים בחירת כלי, Script פותח את Script Workspace, Part/Asset מכוונים ל‑Toolbox, כפתורי Viewport מחליפים כלי עריכה, סצנות ניתנות לבחירה, Inspector tabs מציגים את הבחירה, History/Settings נותנים משוב, ו‑Delete מסתיר/משחזר את האובייקט הנבחר.

## מבנה קבצים
- `index.html`, `styles.css`, `app.js`: אתר הנחיתה בעברית, התקנת PWA והדגמת רצפים.
- `studio.html`, `studio.css`, `studio.js`: סביבת world builder, viewport, hierarchy, toolbox, Script Workspace ובחירת מודלים.
- `model-catalog.json`: קטלוג מודלי Manus מאומת עבור ממשק הבחירה.
- `manifest.webmanifest`, `sw.js`, `icons/*`: מעטפת PWA עם פתיחת הסטודיו ו‑offline shell.

## השלב הבא
חיבור server-side ל‑invokeLLM, שמירת פרויקטים, drag-and-drop אמיתי, עריכת טרנספורמציות, יצירת מודלים/נכסים, הרצת קוד בארגז חול בטוח, syntax highlighting, export ופרסום אמיתי מ‑Studio ל‑Vercel.
