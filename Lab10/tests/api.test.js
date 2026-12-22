import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createServer} from 'node:http';
test('SQLite API: roles, registration, profile, enrollment, courses and users',async()=>{
 const dir=mkdtempSync(join(tmpdir(),'skillspace-'));
 process.env.SFU_DB=join(dir,'test.sqlite');
 const {api,db}=await import('../api.mjs');
 const server=createServer((req,res)=>api(req,res,()=>{res.writeHead(404);res.end()}));
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port+'/api/';
 let cookie='';
 async function req(path,method='GET',body){const r=await fetch(base+path,{method,headers:{'Content-Type':'application/json',...(cookie?{Cookie:cookie}:{})},body:body?JSON.stringify(body):undefined}); const sid=r.headers.get('set-cookie');if(sid)cookie=sid.split(';')[0];return{status:r.status,data:await r.json()}}
 try{
  assert.equal((await req('courses')).data.length,6);
  assert.equal((await req('users')).status,401);
  let r=await req('register','POST',{name:'Тест',email:'check@example.test',password:'Test2026!'});assert.equal(r.status,201);const id=r.data.user.id;
  assert.equal((await req('users')).status,403);
  assert.equal((await req('courses','POST',{})).status,403);
  assert.equal((await req('profile','PUT',{name:'Новое имя',email:'check@example.test'})).data.user.name,'Новое имя');
  assert.equal((await req('enrollments','POST',{courseId:1})).status,201);
  await req('enrollments','POST',{courseId:1});
  assert.equal((await req('enrollments')).data.length,1);
  assert.equal((await req('enrollments/1','DELETE')).status,200);
  assert.equal((await req('enrollments')).data.length,0);
  await req('logout','POST');assert.equal((await req('me')).data.user,null);
  assert.equal((await req('login','POST',{email:'admin@skillspace.test',password:'wrong'})).status,401);
  assert.equal((await req('login','POST',{email:'admin@skillspace.test',password:'Admin2026!'})).status,200);
  assert.equal((await req('users/'+id,'PUT',{name:'Ученик',email:'check@example.test',role:'student'})).status,200);
  const c={title:'Проверка',category:'Разработка',description:'Учебный курс',teacher:'Автор',duration:10,level:'Начальный',price:0};
  r=await req('courses','POST',c);assert.equal(r.status,201);const courseId=r.data.id;
  assert.equal((await req('courses/'+courseId,'PUT',{...c,title:'Обновление'})).status,200);
  assert.equal((await req('courses/'+courseId)).data.title,'Обновление');
 }finally{await new Promise(r=>server.close(r));db.close();rmSync(dir,{recursive:true,force:true})}
});
