# S3 Pre-Signed Upload Node.js + TypeScript Project

This project demonstrates a **Node.js + TypeScript backend** that allows:

- **Private S3 bucket uploads** using **pre-signed URLs**
- **Unique filenames** for every file
- Frontend uploads directly to **S3**
- Frontend sends **file key** to backend to **save in DB**
- CloudFront can be added to serve images efficiently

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
