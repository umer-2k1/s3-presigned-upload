# S3 Pre-Signed Upload Node.js + TypeScript Project

This project demonstrates a **Node.js + TypeScript backend** that allows:

- **Private S3 bucket uploads** using **pre-signed URLs**
- **Unique filenames** for every file
- Frontend uploads directly to **S3**
- Frontend sends **file key** to backend to **save in DB**
- CloudFront can be added to serve images efficiently

---

## Why We Use S3 + Pre-Signed URLs

1. **Save Server Bandwidth and Memory**

   - Without pre-signed URLs, files would be uploaded **to your backend server first**.
   - Backend would need to **receive the file in memory or temporary storage** and then upload to S3.
   - This increases **server bandwidth usage** and consumes **RAM**, which is costly and limits scalability.

2. **Direct Upload to S3**

   - Using **pre-signed URLs**, the **frontend uploads files directly to S3**.
   - Backend only generates a small URL, so **no large file data passes through your server**.
   - Server only needs to save the **file key** in the database → **very lightweight**.

3. **Private Storage**

   - Files remain **private in S3**.
   - Only clients with pre-signed URL can upload.

4. **Scalability**
   - Multiple users uploading simultaneously won’t overload your server.
   - Offloads storage and bandwidth to AWS S3.

---

## Features

- **Private S3 bucket**: All objects are private by default.
- **Pre-signed PUT URLs**: Backend generates URLs for secure direct uploads.
- **Unique filenames**: Prevents collisions and overwrites.
- **Frontend simplicity**: Upload directly using signed URL, then save key in DB.
- **CloudFront (optional but recommended)**: Serve S3 objects efficiently without exposing S3 publicly.

---

## Why Use CloudFront (CDN) Instead of Public S3 GET

1. **Prevent high S3 costs**:

   - Public `GET` requests to S3 cost money per request and bandwidth.
   - If attackers or automated bots repeatedly fetch your files, your S3 bill can spike.

2. **Caching at the Edge**:

   - CloudFront caches your objects at edge locations near users.
   - Subsequent requests are served from the cache, **reducing requests to S3**.

3. **Performance**:

   - Faster content delivery to users globally.

4. **Security**:
   - S3 remains private; CloudFront is the only service allowed to fetch from S3.
   - You can optionally use signed URLs or signed cookies for protected content.

**In short:**

> CloudFront acts as a **cache & proxy**, saving bandwidth, reducing costs, and improving performance while keeping S3 private.

---
