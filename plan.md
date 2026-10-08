# Retzef Engine — תכנית מוצר מעודכנת

## מטרה
Retzef Engine הוא סטודיו Web ויזואלי בסגנון כלי יצירה מקצועי, שמרכז שלושה מסלולים באותו workspace: בניית אתרים, אפליקציות ומשחקים. האתר הציבורי בעברית בשם **מנוע רצף** נשאר שכבת ההיכרות וההתקנה, וה‑PWA נפתח ישירות ב‑Retzef Studio.

## MVP שהועבר
ה‑MVP כולל topbar עם בחירת סוג פרויקט, project strip, Explorer עם Scenes/Layers, קנבס מרכזי לתצוגת Desktop/Mobile, Inspector עם Design/Content/Motion, פעולות Preview/Publish, AI Assist ו‑feedback אינטראקטיבי. המעבר בין אתרים, אפליקציות ומשחקים משנה את התוכן והקונטקסט של הקנבס; כל השינויים בשלב זה הם הדגמת UI מקומית, ללא שמירת פרויקט או מנגנון פרסום עצמאי.

## עיצוב
הסטודיו משתמש באסתטיקה של editor כהה: כחול-לילה להפחתת עומס, מסגרות כחולות-אפרפרות, קורל כצבע פעולה, מנטה למצב תקין וצהוב להדגשות. האתר הציבורי נשאר Neo-editorial בהיר עם קורל רצף. שתי השכבות חולקות את Heebo ו‑Space Grotesk ומוטיב החוליה/הצעד.

## מבנה קבצים
- `index.html`, `styles.css`, `app.js`: אתר הנחיתה בעברית, התקנת PWA והדגמת רצפים.
- `studio.html`, `studio.css`, `studio.js`: סביבת Retzef Studio והאינטראקציות הראשונות.
- `manifest.webmanifest`, `sw.js`, `icons/*`: מעטפת PWA עם פתיחת הסטודיו לאחר התקנה ו‑offline shell.
- `manus-routes.json`: `/`, `/studio.html`.
- `app.config.ts`, `vercel.json`: זהות הפרויקט והגדרות hosting סטטי.

## שלבים הבאים
השלב הבא לאחר ה‑MVP הוא שמירת פרויקטים, drag-and-drop אמיתי של רכיבים, מנוע Preview לכל מסלול, export לקוד/חבילת אפליקציה, ושילוב Publish אמיתי ל‑Vercel.
