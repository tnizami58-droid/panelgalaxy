// Panel Galaxy Store - ইনস্টলের জন্য ছোট সার্ভিস ওয়ার্কার (কিছু ক্যাশ করে না, তাই সাইট সবসময় আপডেটেড থাকে)
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",()=>{});
