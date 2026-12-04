const crypto=require("crypto");
const {admin,db,cors,verify,isAdmin}=require("./_fb");
module.exports=async(req,res)=>{
  cors(res);
  if(req.method==="OPTIONS")return res.status(204).end();
  if(req.method!=="POST")return res.status(405).json({error:"POST only"});
  try{
    const u=await verify(req);
    if(!isAdmin(u))return res.status(403).json({error:"এই অ্যাকাউন্ট অ্যাডমিন হিসেবে অনুমোদিত নয় (ADMIN_UIDS চেক করুন)"});
    const b=req.body||{};
    const title=String(b.title||"").slice(0,80),body=String(b.body||"").slice(0,300),url=String(b.url||"/").slice(0,300);
    if(!title||!body)return res.status(400).json({error:"শিরোনাম ও মেসেজ দিন"});
    const snap=await db.collection("fcmTokens").get();
    const tokens=snap.docs.map(d=>d.data().token).filter(Boolean);
    let sent=0,failed=0;
    for(let i=0;i<tokens.length;i+=500){
      const chunk=tokens.slice(i,i+500);
      const r=await admin.messaging().sendEachForMulticast({tokens:chunk,data:{title,body,url},webpush:{headers:{Urgency:"high",TTL:"86400"}},android:{priority:"high"}});
      sent+=r.successCount;failed+=r.failureCount;
      const dead=[];
      r.responses.forEach((x,j)=>{if(!x.success&&x.error&&/registration-token-not-registered|invalid-registration-token|invalid-argument/.test(x.error.code||""))dead.push(chunk[j])});
      await Promise.all(dead.map(t=>db.collection("fcmTokens").doc(crypto.createHash("sha256").update(t).digest("hex")).delete().catch(()=>{})));
    }
    res.status(200).json({total:tokens.length,sent,failed});
  }catch(e){res.status(500).json({error:e.message})}
};
