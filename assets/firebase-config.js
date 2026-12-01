// Firebase 設定：沿用 robot-9dae4（和機器人闖關 robot-quest 同一個專案）。
// 不想用雲端時，把整個物件改成 null，頁面只存在這台電腦的瀏覽器。
// Firestore 規則：robot-quest/firestore.rules（含 legocourse 集合），到 Firebase 主控台 → Firestore Database → 規則 → 貼上發布。
// 另外要在 Authentication 開啟「匿名」登入。
window.LC_FIREBASE = {
  apiKey: 'AIzaSyAe3yJ56zWYzP9gTzTTRM-yvfWfBbEesJc',
  authDomain: 'robot-9dae4.firebaseapp.com',
  projectId: 'robot-9dae4',
  storageBucket: 'robot-9dae4.firebasestorage.app',
  messagingSenderId: '723629076114',
  appId: '1:723629076114:web:b3879347bb421d1f65404b'
};
