// מראה איפה הדף פתוח: מהמחשב או מהשרת
const where = document.getElementById('where');
if (location.protocol === 'file:') {
  where.textContent = '📁 פתוח מהמחשב (בלי שרת)';
  where.className = 'badge local';
} else {
  where.textContent = '🌐 פתוח מהשרת: ' + location.host;
  where.className = 'badge live';
}

// כפתור 1: רץ בדפדפן בלבד
let clicks = 0;
document.getElementById('clientBtn').addEventListener('click', () => {
  clicks++;
  const el = document.getElementById('clientResult');
  el.className = 'result ok';
  el.textContent = `לחצת ${clicks} פעמים. החישוב הזה נעשה במחשב שלך.`;
});

// כפתור 2: פונה לשרת
document.getElementById('serverBtn').addEventListener('click', async () => {
  const el = document.getElementById('serverResult');
  el.className = 'result';
  el.textContent = 'שולחת בקשה לשרת...';
  try {
    const res = await fetch('/api/hello');
    if (!res.ok) throw new Error('status ' + res.status);
    const data = await res.json();
    el.className = 'result ok';
    el.textContent = `${data.message} (שעת השרת: ${data.serverTime}, אזור: ${data.region})`;
  } catch {
    el.className = 'result err';
    el.textContent = 'אין תשובה מהשרת. זה צפוי כשהדף פתוח מהמחשב. נסי שוב אחרי ההעלאה ל-Vercel.';
  }
});
