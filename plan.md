# Retzef Engine — תכנית מוצר מעודכנת

## מטרה
Retzef Engine הוא סטודיו Web ויזואלי בסגנון Roblox Studio, שמרכז בניית אתרים, אפליקציות ומשחקים באותו workspace. ה‑PWA נפתח ישירות ב‑Retzef Studio, עם viewport תלת־ממדי, Hierarchy, Toolbox, Inspector ומסייע AI.

## שלב v0.2 שהועבר
הסטודיו כולל viewport תלת־ממדי מדומה עם world grid, island, platform, palm tree ו‑spawn point; Explorer שמציג Scenes ו‑Hierarchy; Toolbox עם נכסי Cube/Sphere/Nature/UI; בחירת Perspective/Top/Mobile; Inspector ל‑Transform/Appearance; מצב Play; ומסך AI Builder.

### קטלוג מודלים
הקובץ `model-catalog.json` נוצר מהקטלוג החי של Manus בתאריך 2026-10-08. הוא מציג רק מודלים מאומתים: `gpt-5-nano`, `gpt-5-mini`, `gpt-5`, `gpt-5.5`, `gemini-3-flash-preview`, `gemini-3.1-pro-preview`. שמות שהמשתמש הציע אך לא הוחזרו בקטלוג החי אינם מוצגים כזמינים. בחירת המודל, effort ופרומפט AI Builder עובדים כרגע ב‑UI מקומי.

## מבנה קבצים
- `index.html`, `styles.css`, `app.js`: אתר הנחיתה בעברית, התקנת PWA והדגמת רצפים.
- `studio.html`, `studio.css`, `studio.js`: סביבת world builder, hierarchy, toolbox, viewport ובחירת מודלים.
- `model-catalog.json`: קטלוג מודלי Manus מאומת עבור ממשק הבחירה.
- `manifest.webmanifest`, `sw.js`, `icons/*`: מעטפת PWA עם פתיחת הסטודיו ו‑offline shell.

## השלב הבא
חיבור `invokeLLM` בצד שרת, שמירת פרויקטים, drag-and-drop אמיתי, עריכת טרנספורמציות, יצירת מודלים/נכסים, export ופרסום אמיתי מ‑Studio ל‑Vercel.
