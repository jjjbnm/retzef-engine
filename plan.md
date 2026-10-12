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
 הקובץ `model-catalog.json` נוצר מהקטלוג החי של Manus בתאריך 2026-10-08. הוא מציג רק מודלים מאומתים: `gpt-5-nano`, `gpt-5-mini`, `gpt-5`, `gpt-5.5`, `gemini-3-flash-preview`, `gemini-3.1-pro-preview`. `Claude.ai Sonnet 5.5` מוצג ב‑AI Builder כברירת המחדל המבוקשת, ו‑`Haiku 5.5` מוצג כאפשרות החלפה; שניהם מסומנים Pending catalog עד שיופיעו בפועל בקטלוג.

### פעולות ממשק
כפתורי Ribbon מפעילים בחירת כלי, Script פותח את Script Workspace, Part/Asset מכוונים ל‑Toolbox, כפתורי Viewport מחליפים כלי עריכה, סצנות ניתנות לבחירה, Inspector tabs מציגים את הבחירה, History/Settings נותנים משוב, ו‑Delete מסתיר/משחזר את האובייקט הנבחר.

## מבנה קבצים
- `index.html`, `styles.css`, `app.js`: אתר הנחיתה בעברית, התקנת PWA והדגמת רצפים.
- `studio.html`, `studio.css`, `studio.js`: סביבת world builder, viewport, hierarchy, toolbox, Script Workspace ובחירת מודלים.
- `model-catalog.json`: קטלוג מודלי Manus מאומת עבור ממשק הבחירה.
- `manifest.webmanifest`, `sw.js`, `icons/*`: מעטפת PWA עם פתיחת הסטודיו ו‑offline shell.

### Account access preview
הקבצים `auth.html`, `auth.css` ו־`auth.js` מספקים מסך UI מלא ל־Sign in / Create account, Google, Email עם OTP, Username + Password, מסך הסכמה לחיבור ChatGPT וכלי Retzef Engine, והודעות אבטחה מפורשות. זהו Preview בלבד: אין שליחת סיסמאות, אין יצירת משתמשים, ואין OAuth פעיל. אין להציג את המערכת כמחוברת עד להשלמת backend ובדיקות.

## השלב הבא
חיבור server-side ל‑invokeLLM, שמירת פרויקטים, drag-and-drop אמיתי, עריכת טרנספורמציות, יצירת מודלים/נכסים, הרצת קוד בארגז חול בטוח, syntax highlighting, export ופרסום אמיתי מ‑Studio ל‑Vercel.

### Authentication implementation gates
- OAuth Google: client ID/secret, allowed redirect URIs, state + PKCE, callback validation and account linking.
- Email OTP: transactional email provider, hashed one-time codes, expiry, single-use invalidation, resend/rate limits and abuse monitoring.
- Password accounts: server-side Argon2id/bcrypt hashing, credential rate limits, secure session cookies and recovery flow.
- Data layer: encrypted production database with account, provider identity, session, consent and ChatGPT grant/revocation records.
- ChatGPT OAuth: registered client, exact redirect allowlist, authorization code exchange, short-lived access tokens/rotation, scope enforcement and revoke endpoint.
- Operational readiness: HTTPS, secret management, audit logs, CSRF protection, tests against a staging database, and independent verification before changing the UI status from Preview.
