// client.ts
export interface UploadResponse {
  success: boolean;
  message?: string;
  imageKey?: string;
  imageUrl?: string;
}

interface PresignedUrlResponse {
  uploadUrl: string;
  key: string;
}

export async function uploadFile(
  file: File,
  saveUrl: string,
  presignedUrlApi: string
): Promise<UploadResponse> {
  try {
    // Step 1: Request pre-signed URL
    const presignedRes = await fetch(presignedUrlApi, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fileType: file.type }),
    });

    if (!presignedRes.ok) {
      const text = await presignedRes.text();
      throw new Error(`Failed to get presigned URL: ${text}`);
    }

    const { uploadUrl, key } =
      (await presignedRes.json()) as PresignedUrlResponse;

    // Step 2: Upload file to S3
    const uploadRes = await fetch(uploadUrl, {
      method: "PUT",
      headers: { "Content-Type": file.type },
      body: file,
    });

    if (!uploadRes.ok) {
      const text = await uploadRes.text();
      throw new Error(`Failed to upload file to S3: ${text}`);
    }

    // Step 3: Save `key` to DB
    const saveRes = await fetch(saveUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageKey: key }),
    });

    if (!saveRes.ok) {
      const text = await saveRes.text();
      throw new Error(`Failed to save file key to DB: ${text}`);
    }

    const saveData = await saveRes.json();

    return {
      success: true,
      imageKey: key,
      imageUrl: saveData.imageUrl,
    };
  } catch (error: any) {
    return { success: false, message: error.message || "Unknown error" };
  }
}
