import type { ApiError } from "@briefmate/shared";
<<<<<<< HEAD

const API_BASE = "/api";

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = typeof window !== "undefined"
    ? localStorage.getItem("briefmate_token")
    : null;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    const error: ApiError = await res.json().catch(() => ({
      message: "An unexpected error occurred",
      status: res.status,
    }));
    throw error;
  }

  return res.json();
}

export const api = {
  get: <T>(endpoint: string) => request<T>(endpoint),
  post: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, { method: "POST", body: JSON.stringify(body) }),
  put: <T>(endpoint: string, body: unknown) =>
    request<T>(endpoint, { method: "PUT", body: JSON.stringify(body) }),
  delete: <T>(endpoint: string) =>
    request<T>(endpoint, { method: "DELETE" }),
};
=======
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
>>>>>>> origin/feat/frontend-scaffold
