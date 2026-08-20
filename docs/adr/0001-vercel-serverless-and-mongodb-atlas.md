# Use Vercel Serverless API with MongoDB Atlas

The CRM will deploy from one repository to Vercel, with the React frontend and Node API hosted together. We chose Vercel serverless functions plus MongoDB Atlas because it keeps hackathon deployment simple, gives judges one production URL, and still supports persistent CRM data through Atlas. Backend code must use cached database connections because serverless functions may be created and reused per request.
