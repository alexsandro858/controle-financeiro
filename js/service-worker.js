const CACHE = "financeiro-v1";


const arquivos = [

"index.html",

"dashboard.html",

"css/style.css",

"css/dashboard.css",

"js/login.js",

"js/dashboard.js",

"js/utils.js"

];



self.addEventListener("install", evento=>{


evento.waitUntil(

caches.open(CACHE)

.then(cache=>{

return cache.addAll(arquivos);

})

);


});





self.addEventListener("fetch", evento=>{


evento.respondWith(


caches.match(evento.request)

.then(resposta=>{


return resposta || fetch(evento.request);


})


);


});