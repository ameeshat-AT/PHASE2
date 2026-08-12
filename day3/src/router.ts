import http from 'http'
import url from 'url'
import { getUsers, createUser, getUser, changeUser, deleteUser } from './controller.ts'
let id;
export const server = http.createServer((req, res) => {
   const urlPath = req.url || '';
   const urlParts = urlPath.split('/');
   if (urlParts[1] === 'tasks' && req.method === 'GET' && !urlParts[2]) {
      console.log('Request type:' + req.method + " " + "Endpoint" + req.url);
      getUsers(req, res);
   }
   else if (urlParts[1] === 'tasks' && req.method === 'POST') {
      console.log('Request type:' + req.method + " " + "Endpoint" + req.url);
      createUser(req, res);
   }
   else if (urlParts[1] === 'tasks' && req.method === 'GET' && urlParts[2]) {
      console.log('Request type:' + req.method + " " + "Endpoint" + req.url);
      getUser(req, res, String(urlParts[2]))
   }
   else if (urlParts[1] === 'tasks' && req.method === 'PATCH' && urlParts[2]) {
      console.log('Request type:' + req.method + " " + "Endpoint" + req.url);
      changeUser(req, res, String(urlParts[2]))
   }
   else if (urlParts[1] === 'tasks' && req.method === 'DELETE' && urlParts[2]) {
      console.log('Request type:' + req.method + " " + "Endpoint" + req.url);
      deleteUser(req, res, String(urlParts[2]))
   }
   else {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: "Route not found" }));
   }
})