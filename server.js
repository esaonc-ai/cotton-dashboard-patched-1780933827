const path=require("path");
const fs=require("fs");
const fastify=require("fastify")({logger:false});
fastify.register(require("@fastify/static"),{root:__dirname,prefix:"/"});
fastify.setNotFoundHandler((req,reply)=>reply.code(404).send({status:"unavailable",message:"This reconstructed preview only contains the patched frontend."}));
fastify.get("/",(req,reply)=>reply.type("text/html").send(fs.readFileSync(path.join(__dirname,"index.html"),"utf8")));
const port=Number(process.env.PORT||3001);
fastify.listen({host:"0.0.0.0",port}).then(()=>console.log(`listening ${port}`));
