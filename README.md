# TrailTrack

A web app for logging outdoor activities (hikes, runs, rides), tracking stats over time, and journaling notes per trip.

Full documentation lives in the project wiki (see the separate `trailtrack-wiki` folder you received, or push it to your repo's GitHub Wiki). Start with `Getting-Started.md` for setup instructions.

## Quick Start

```bash
# install
cd server && npm install
cd ../client && npm install

# configure
cp server/.env.example server/.env
cp client/.env.example client/.env
# edit server/.env with your DATABASE_URL and JWT_SECRET

# set up the database
cd ../server
npx prisma migrate dev --name init
npx prisma generate

# run (two terminals)
npm run dev            # from server/
cd ../client && npm run dev   # from client/
```

Frontend: http://localhost:5173
Backend:  http://localhost:4000
