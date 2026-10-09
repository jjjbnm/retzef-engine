# תוצרי קבלה

- [x] אתר בעברית בשם מנוע רצף מציג באופן ברור מהו Retzef Engine, למי הוא מיועד ומה הערך המרכזי שלו.
- [x] כפתור התקנת PWA פועל עם fallback מתאים והמעטפת כוללת manifest, אייקונים ו‑service worker.
- [x] Retzef Studio מציג workspace מאוחד לאתרים, אפליקציות ומשחקים.
- [x] Retzef Studio מסודר כמו Roblox Studio עם Ribbon של Home/Model/Test/View/Plugins, Explorer משמאל, Viewport במרכז, Inspector מימין ו‑status bar בתחתית.
- [x] סביבת ה‑Studio כוללת viewport תלת־ממדי מדומה בסגנון Roblox Studio עם grid, island, platform, palm tree ו‑spawn point.
- [x] סביבת ה‑Studio כוללת Explorer עם Scenes ו‑Hierarchy, Toolbox לנכסים ו‑Inspector למאפייני אובייקט.
- [x] קיימים מצבי Perspective, Top ו‑Mobile, ומצב Play/Stop אינטראקטיבי.
- [x] קיים AI Builder עם בחירת מודל, effort ופרומפט ליצירת שינוי בסצנה.
- [x] Claude.ai Sonnet 5.5 מוצג בצד כברירת המחדל המבוקשת עם סטטוס ברור כשהוא אינו קיים בקטלוג החי.
- [x] Haiku 5.5 מופיע כחלופת Claude שניתנת לבחירה מתוך חלונית המודלים.
- [x] כפתורי Ribbon, כלי Viewport, סצנות, Inspector tabs, History/Settings ו‑Delete מגיבים בפעולות ומשוב למשתמש.
- [x] רשימת המודלים מוצגת רק מתוך קטלוג Manus החי המאומת, בלי להציג שמות שאינם זמינים בפועל.
- [x] Script Workspace נפתח מתוך ה‑Studio וכולל Script, LocalScript, ModuleScript, ServerScript ו‑ClientScript.
- [x] Script Workspace כולל רשימת קבצים, עורך קוד עם מספרי שורות, Console/Problems/Output, Run ו‑Save.
- [x] עורך הקוד מאפשר הדבקה ועריכה עד 10MB לפי גודל בתים אמיתי, מציג מונה גודל, מונע חריגה ושומר את תחילת הקוד כאשר הדבקה גדולה מהמגבלה.
- [x] בורר השפות כולל HTML, CSS, JavaScript, Python, TypeScript, Node.js, Java, C, C++, C#, Rust, PHP, Ruby, Swift, Kotlin, Go, Dart, Lua, GDScript, SQL, Assembly, npm, API ו‑Luau.
- [x] בחירת שפה מחליפה קוד דוגמה ומעדכנת את שם השפה והקובץ בעורך.
- [x] קוד המקור נשמר ב‑GitHub והפרויקט מחובר ל‑Vercel.
- [x] מסך Account Preview כולל Sign in עם Google, Email ו־Username + Password, מסך Create account, זרימת OTP מדומה, מסך הרשאות ChatGPT וכלי Retzef Engine, וסימון מפורש שהספקים אינם מחוברים.
- [ ] לחבר ספק Google אמיתי עם OAuth 2.0, PKCE, state, callback ורשימת redirect URIs מאושרת.
- [ ] לחבר ספק דוא״ל אמיתי לשליחת OTP חד־פעמי עם תוקף מוגבל, hashing, invalidation ו־rate limits.
- [ ] להוסיף backend ומסד נתונים מאובטח לחשבונות, זהויות ספק, סשנים, הסכמות והרשאות ChatGPT; אין לשמור סיסמאות גלויות.
- [ ] לממש Authorization Server מלא עבור ChatGPT: קוד חד־פעמי, החלפה באסימון, scope enforcement, PKCE וביטול גישה.
- [ ] לבצע בדיקות staging וסקירת אבטחה; רק לאחר הצלחה להסיר את סימון Preview ולאפשר פעולות חשבון אמיתיות.

> הערה: בגרסה זו ה‑viewport, הנכסים, Script Workspace וה‑AI Builder הם MVP אינטראקטיבי בצד לקוח. השלב הבא הוא חיבור server-side, syntax highlighting, שמירת פרויקטים, sandbox בטוח להרצת קוד ו‑export.
