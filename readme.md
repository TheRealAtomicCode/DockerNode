
How to run the code from cli:

Everything from cli:	      npm run docker:up or docker-compose up
Just backend + db from cli:	  npm run docker:api
Just frontend from cli:       npm run docker:client (assumes api already running)

How to run the code from debugger (only backend):

Debugger (backend only)	F5 → "Debug API (Docker)" — starts postgres+api, attaches
Debugger (full stack)	F5 → "Full Stack Debug" — starts all 3, attaches backend + opens Chrome



_________________________________________________________________________________________________

to scafflold and seed the postgres database:
docker-compose exec api npm run resetdb

to run the black and front enmd with the database: 
docker compose up --build      

if not first time or made big changes: 
docker-compose up 

