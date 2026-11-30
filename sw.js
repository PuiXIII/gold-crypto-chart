// Service worker เล็ก ๆ สำหรับแสดงการแจ้งเตือนราคา (Android Chrome ต้องแจ้งผ่าน service worker)
// ไม่แคชไฟล์ใด ๆ — หน้าเว็บโหลดสดจากเซิร์ฟเวอร์ทุกครั้ง
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) { if ('focus' in c) return c.focus(); }
    if (self.clients.openWindow) return self.clients.openWindow(self.registration.scope);
  })());
});
