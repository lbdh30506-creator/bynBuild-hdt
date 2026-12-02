// محرك توليد وإدارة 100,000 قالب كروت واي فاي
// تطوير: المهندس والمطور أبي المقداد الخوخي
const WIFI_TEMPLATES_ENGINE = {
    total: 100000,
    themes: [
        { name: 'كلاسيك الشبكات الأزرق', pri: '#0369a1', sec: '#f59e0b', txt: '#0369a1' },
        { name: 'ألعاب وببجي الناري', pri: '#dc2626', sec: '#f59e0b', txt: '#991b1b' },
        { name: 'الزمرد الأخضر السريع', pri: '#16a34a', sec: '#22c55e', txt: '#14532d' },
        { name: 'الباقة الذهبية الملكية', pri: '#d97706', sec: '#fbbf24', txt: '#78350f' }
    ],
    getById(id) {
        const safe = Math.max(1, Math.min(this.total, id));
        const theme = this.themes[(safe - 1) % this.themes.length];
        return { id: safe, ...theme };
    }
};