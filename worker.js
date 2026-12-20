export class Relay {
 constructor(state){this.clients=new Set();}
 async fetch(req){
  const pair=new WebSocketPair(); const [client,server]=Object.values(pair);
  server.accept(); this.clients.add(server);
  server.addEventListener("message",e=>{for(const c of this.clients) if(c!==server) try{c.send(e.data)}catch{}});
  server.addEventListener("close",()=>this.clients.delete(server));
  return new Response(null,{status:101,webSocket:client});
 }
}
export default {
 async fetch(req,env){
  if(req.headers.get("Upgrade")==="websocket"){
   const id=env.RELAY.idFromName("main");
   return env.RELAY.get(id).fetch(req);
  }
  return new Response("mengshou-console relay");
 }
}
