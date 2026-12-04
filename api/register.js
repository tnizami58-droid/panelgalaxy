const crypto=require("crypto");
const {db,cors,verify}=require("./_fb");
module.exports=async(req,res)=>{
  cors(res);
  if(req.method==="OPTIONS")return res.status(204).end();
  if(req.method!=="POST")return res.status(405).json({error:"POST only"});
  try{
    const u=await verify(req);
    const token=String((req.body||{}).token||"");
    if(token.length<50||token.length>1500)return res.status(400).json({error:"টোকেন ঠিক নয়"});
    const id=crypto.createHash("sha256").update(token).digest("hex");
    await db.collection("fcmTokens").doc(id).set({token,uid:u.uid,updatedAt:Date.now()},{merge:true});
    res.status(200).json({ok:true});
  }catch(e){res.status(401).json({error:e.message})}
};
