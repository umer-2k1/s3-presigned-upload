import { Request, Response } from "express";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { v4 as uuid } from "uuid";
import { s3 } from "../config/s3";

export const getPresignedUrl = async (req: Request, res: Response) => {
  try {
    const { fileType } = req.body; // FE sends MIME type e.g. "image/jpeg"
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(fileType)) {
      return res.status(400).json({ message: "Invalid file type" });
    }

    // Generate unique filename
    const fileExtension = fileType.split("/")[1];
    const key = `uploads/images/${uuid()}.${fileExtension}`;

    const command = new PutObjectCommand({
      Bucket: process.env.S3_BUCKET!,
      Key: key,
      ContentType: fileType,
    });

    const uploadUrl = await getSignedUrl(s3, command, {
      expiresIn: 60 * 5, // 5 minutes
    });

    res.json({
      uploadUrl,
      key, // FE will save this key in DB later
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to generate pre-signed URL" });
  }
};
