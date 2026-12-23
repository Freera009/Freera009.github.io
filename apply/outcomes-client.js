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

// Kostenloser Review Collector aus dem Trustpilot-Konto von Freera. Öffentliche Kennungen, kein Schlüssel.
export const REVIEW_COLLECTOR={templateId:'56278e9abfbbba0bdcd568bc',businessUnitId:'6b2b2a2389ba15a480007c82',height:'52px',width:'100%'};
// Öffentliches Profil: Ersatz, wenn das Widget nicht lädt (z. B. durch einen Werbeblocker).
export const REVIEW_PAGE='https://www.trustpilot.com/review/freeraconsulting.com';
const LOCALES={de:'de-DE',ru:'ru-RU'}; // Trustpilot bietet kein Aserbaidschanisch und kein Türkisch: dort Englisch
// Invoke after third-party content consent. Use a dedicated empty element.
let bootstrap;
export async function mountTrustBox(element,config,allowThirdParty,lang='de'){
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
  Object.assign(element.dataset,{locale:LOCALES[lang]||'en-US',templateId:config.templateId,businessunitId:config.businessUnitId,
    ...(config.height?{styleHeight:config.height,styleWidth:config.width}:{})});
  window.Trustpilot.loadFromElement(element,true);
  return true;
}
