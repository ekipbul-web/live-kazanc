const {Pool}=require('pg');
let pool;
function db(){if(!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not configured'); if(!pool) pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false},max:5}); return pool;}
function json(res,status,data){res.status(status).setHeader('Content-Type','application/json; charset=utf-8').setHeader('Cache-Control','no-store').json(data)}
function cookie(req,name){const raw=req.headers.cookie||'';const part=raw.split(';').map(x=>x.trim()).find(x=>x.startsWith(name+'='));return part?decodeURIComponent(part.slice(name.length+1)):null}
function setCookie(res,name,value,opts=''){res.setHeader('Set-Cookie',name+'='+encodeURIComponent(value)+'; Path=/; HttpOnly; Secure; SameSite=Lax; '+opts)}
function clearCookie(res,name){setCookie(res,name,'','Max-Age=0')}
function hash(s){return require('crypto').createHash('sha256').update(s).digest('hex')}
async function user(req){const token=cookie(req,'lk_session');if(!token)return null;const q=await db().query('SELECT u.id,u.email,u.display_name,u.role FROM user_sessions s JOIN app_users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>now()', [hash(token)]);return q.rows[0]||null}
function method(req,res,allowed){if(!allowed.includes(req.method)){res.setHeader('Allow',allowed.join(', '));json(res,405,{error:'Method not allowed'});return false}return true}
module.exports={db,json,cookie,setCookie,clearCookie,hash,user,method};