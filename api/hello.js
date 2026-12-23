// פונקציית שרת: הקוד הזה רץ בשרת של Vercel, לא בדפדפן.
// כל קובץ בתיקייה api הופך לכתובת. הקובץ הזה זמין ב- /api/hello
export default function handler(req, res) {
  const serverTime = new Date().toLocaleTimeString('he-IL', { timeZone: 'Asia/Jerusalem' });

  res.status(200).json({
    message: 'שלום מהשרת! 👋',
    serverTime,
    region: process.env.VERCEL_REGION || 'לא ידוע',
  });
}
