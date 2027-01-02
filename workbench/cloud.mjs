// A fresh attempt ID follows each explicit approval. Never replay a failed POST.
const client=crypto.randomUUID();
const endpoint=['https://jimengyang.com','https://www.jimengyang.com'].includes(location.origin)
  ? 'https://d1umlpc3bzdf5v.cloudfront.net/api/studio'
  : '/api/studio';
export async function availability(){
  try{
    const r=await fetch(endpoint+'?client='+client,{credentials:'omit',cache:'no-store',redirect:'error',signal:AbortSignal.timeout(16000)});
    if(r.ok){
      const state=await r.json();
      if(typeof state?.cloud==='boolean'&&typeof state.gemini==='boolean')return state;
    }
  }catch{}
  return {cloud:false,gemini:false,study:false,disconnected:true};
}
export async function requestStep(op,payload){
  const body=JSON.stringify({...payload,op,client,approved:true,requestId:crypto.randomUUID()});
  const bytes=new TextEncoder().encode(body);
  if(bytes.byteLength>5500000)throw Error('The request is too large. Select a smaller image. No request was sent.');
  const digest=await crypto.subtle.digest('SHA-256',bytes);
  const checksum=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('');
  let response;
  try{
    response=await fetch(endpoint,{method:'POST',credentials:'omit',redirect:'error',
      signal:AbortSignal.timeout(149000),referrerPolicy:'same-origin',
      headers:{'Content-Type':'application/json','X-Studio-Intent':'confirm','x-amz-content-sha256':checksum},
      body});
  }catch{throw Error('The cloud service did not respond in time. Your study is unchanged. No automatic retry was sent.')}
  let result;
  try{result=await response.json()}catch{throw Error('The cloud response was incomplete. Your study is unchanged. No automatic retry was sent.')}
  if(!response.ok||!result||result.error)throw Error(result?.error||'The service could not finish. Your work is unchanged.');
  return result;
}
