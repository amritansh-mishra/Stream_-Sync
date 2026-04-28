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