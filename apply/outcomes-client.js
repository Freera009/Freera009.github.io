// Design-independent adapter. Import from a module on the customer site.
async function post(route,body={}){
  const res=await fetch('/apply/account-api/'+route,{method:'POST',credentials:'same-origin',
    headers:{'content-type':'application/json','x-freera':'account'},body:JSON.stringify(body)});
  const result=await res.json();
  if(!res.ok)throw Error(result.error||'unavailable');
  return result;
}
export const impact=async()=>{
  const response=await fetch('https://app.freeraconsulting.com/api/impact',{credentials:'omit',cache:'no-store'});
  if(!response.ok)throw Error('unavailable');
  return response.json();
};
export const myOutcomes=()=>post('outcomes');
export const claimStart=(ref,date)=>post('outcomes',{action:'claim',ref,date});
export const storyConsent=(ref,allow)=>post('outcomes',{action:'consent',ref,allow});
export const reviewStatus=()=>post('trustpilot');
export const reviewLink=(name,shareEmail)=>post('trustpilot',{action:'link',name,shareEmail});

// Öffentliches Trustpilot-Profil. Nur ein Link mit eigenem Logo-Bild: Beim Seitenaufruf geht nichts an Trustpilot.
export const REVIEW_PAGE='https://www.trustpilot.com/review/freeraconsulting.com';
