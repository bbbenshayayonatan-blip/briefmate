import type { ApiError } from "@briefmate/shared";
const API_BASE="/api";
async function request<T>(e:string,o:RequestInit={}):Promise<T>{
  const t=typeof window!=="undefined"?localStorage.getItem("briefmate_token"):null;
  const h:Record<string,string>={"Content-Type":"application/json",...o.headers as Record<string,string>};
  if(t)h["Authorization"]=`Bearer ${t}`;
  const r=await fetch(`${API_BASE}${e}`,{...o,headers:h});
  if(!r.ok){throw await r.json().catch(()=>({message:"Unexpected error",status:r.status})as ApiError)}
  return r.json();
}
export const api={get:<T>(e:string)=>request<T>(e),post:<T>(e:string,b:unknown)=>request<T>(e,{method:"POST",body:JSON.stringify(b)}),put:<T>(e:string,b:unknown)=>request<T>(e,{method:"PUT",body:JSON.stringify(b)}),delete:<T>(e:string)=>request<T>(e,{method:"DELETE"})};
