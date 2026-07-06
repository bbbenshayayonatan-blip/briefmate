import handler from "./dist/server/server.js";
const P=3000,H="0.0.0.0",C=`${import.meta.dir}/dist/client`;
const FP=`for _ in $(seq 1 25); do pids=$(lsof -t -iTCP:${P} -sTCP:LISTEN 2>/dev/null||true); if [ -z "$pids" ]; then exit 0; fi; kill $pids 2>/dev/null||true; sleep 0.2; done`;
for(let a=1;;a++){await Bun.$`sudo sh -c ${FP}`.quiet().nothrow();try{Bun.serve({port:P,hostname:H,async fetch(req){const{pathname}=new URL(req.url);if(pathname!=="/"){const f=Bun.file(C+pathname);if(await f.exists())return new Response(f)}return(handler as {fetch:(r:Request)=>Response|Promise<Response>}).fetch(req)}});break}catch(e){if(a>=10)throw e;await Bun.sleep(200)}}
console.log(`BriefMate serving on http://${H}:${P}`);
