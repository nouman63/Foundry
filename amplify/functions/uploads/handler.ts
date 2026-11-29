import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { createPresignedPost } from "@aws-sdk/s3-presigned-post";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "node:crypto";
const s3 = new S3Client({});
const extensions: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
export const handler = async (event: any) => {
  const reply = (statusCode: number, body: unknown) => ({
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": process.env.APP_ORIGIN!,
    },
    body: JSON.stringify(body),
  });
  const sub = event.requestContext?.authorizer?.claims?.sub;
  if (!sub) return reply(401, { message: "Sign in required" });
  try {
    const body = JSON.parse(event.body || "{}");
    if (event.resource === "/photos/view") {
      if (
        typeof body.key !== "string" ||
        !/^photos\/[a-zA-Z0-9-]+\/[a-zA-Z0-9-]+\.(jpg|png|webp)$/.test(body.key)
      )
        return reply(400, { message: "Invalid image key" });
      const url = await getSignedUrl(
        s3,
        new GetObjectCommand({
          Bucket: process.env.BUCKET_NAME,
          Key: body.key,
        }),
        { expiresIn: 300 },
      );
      return reply(200, { url });
    }
    if (!extensions[body.contentType])
      return reply(400, { message: "Unsupported image type" });
    const key = `photos/${sub}/${randomUUID()}.${extensions[body.contentType]}`;
    const post = await createPresignedPost(s3, {
      Bucket: process.env.BUCKET_NAME!,
      Key: key,
      Expires: 60,
      Fields: { "Content-Type": body.contentType },
      Conditions: [
        ["content-length-range", 1, 2097152],
        ["eq", "$Content-Type", body.contentType],
      ],
    });
    console.info("Photo upload authorized", {
      requestId: event.requestContext.requestId,
    });
    return reply(200, { ...post, key });
  } catch {
    console.error("Photo request failed", {
      requestId: event.requestContext?.requestId,
    });
    return reply(400, { message: "Could not process image request" });
  }
};
