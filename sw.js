// Panel Galaxy Store - সার্ভিস ওয়ার্কার (ইনস্টল + ব্যাকগ্রাউন্ড নোটিফিকেশন)। কিছু ক্যাশ করে না, তাই সাইট সবসময় আপডেটেড থাকে।
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js","https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
firebase.initializeApp({apiKey:"AIzaSyDgzPqggF4syaD7wu0FyNm_czBhJvfLyyE",authDomain:"tttuu-55c78.firebaseapp.com",projectId:"tttuu-55c78",storageBucket:"tttuu-55c78.firebasestorage.app",messagingSenderId:"679520972919",appId:"1:679520972919:web:e2b176c7249aadc2e31672"});
const messaging=firebase.messaging();
const LOGO="https://i.postimg.cc/DZ3QbDyq/6287285759014278663.jpg";
messaging.onBackgroundMessage(p=>{
  const d=p.data||{};
  return self.registration.showNotification(d.title||"Panel Galaxy Store",{body:d.body||"",icon:LOGO,badge:LOGO,data:{url:d.url||"/"}});
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  const u=new URL((e.notification.data&&e.notification.data.url)||"/",self.location.origin).href;
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{
    for(const c of cs){if("focus"in c){c.focus();if("navigate"in c)c.navigate(u);return}}
    return clients.openWindow(u);
  }));
});
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",()=>{});
