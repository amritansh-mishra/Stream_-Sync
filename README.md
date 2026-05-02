- apps/api/src (backend server)
- apps/worker/src (Background jobs / async processing)
- apps/web(frontend app)

- Use = npm run dev:api
  npm run dev:worker
  npm run dev:web


User → customer
Job → a video processing request
JobOutput → finished products (video, GIF, thumbnails)
Metadata → technical details of video

- So why not install Prisma at the root?
Because the schema and migrations live inside apps/api. The worker just borrows the generated Prisma client from there.

- The API (apps/api) is the only one that receives requests from users — login, upload a file, get job status, etc. So it needs Prisma to read/write to the database
- The Worker (apps/worker) also needs Prisma — because after it finishes processing a video, it needs to update the job status in the database to COMPLETED
- The Frontend (apps/web) never touches the database directly — it only talks to the API

