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

// Invoke after third-party content consent. Use a dedicated empty element.
let bootstrap;
export async function mountTrustBox(element,config,allowThirdParty){
  if(!config||allowThirdParty!==true)return false;
  if(!window.Trustpilot){
    bootstrap??=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js';
      script.onload=resolve;
      script.onerror=()=>{bootstrap=undefined;reject(Error('TrustBox unavailable'));};
      document.head.append(script);
    });
    await bootstrap;
  }
  element.classList.add('trustpilot-widget');
  Object.assign(element.dataset,{locale:'de-DE',templateId:config.templateId,businessunitId:config.businessUnitId});
  window.Trustpilot.loadFromElement(element,true);
  return true;
}
