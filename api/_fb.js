const admin=require("firebase-admin");
if(!admin.apps.length){
  const sa=JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT||"{}");
  if(sa.private_key)sa.private_key=sa.private_key.replace(/\\n/g,"\n");
  admin.initializeApp({credential:admin.credential.cert(sa)});
}
const db=admin.firestore();
const cors=res=>{res.setHeader("Access-Control-Allow-Origin","*");res.setHeader("Access-Control-Allow-Headers","Content-Type, Authorization");res.setHeader("Access-Control-Allow-Methods","POST, OPTIONS")};
async function verify(req){
  const h=req.headers.authorization||"";
  if(!h.startsWith("Bearer "))throw new Error("লগইন নেই");
  return admin.auth().verifyIdToken(h.slice(7));
}
const isAdmin=u=>(process.env.ADMIN_UIDS||"").split(",").map(x=>x.trim()).filter(Boolean).includes(u.uid);
module.exports={admin,db,cors,verify,isAdmin};
