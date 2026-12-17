import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import path from 'path';
import crypto from 'crypto';
import { env } from '../configs/env';

type UploadOptions = {
  folder: string;
  filename: string;
  contentType?: string;
};

let client: S3Client | null = null;

function getClient(): S3Client {
  if (client) return client;

  const { endpoint, accessKeyId, secretAccessKey } = env.r2;
  if (!endpoint || !accessKeyId || !secretAccessKey || !env.r2.bucketName) {
    throw new Error(
      'R2 storage is not configured. Set R2_ACCOUNT_ID (or R2_ENDPOINT), R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME, and R2_PUBLIC_URL.'
    );
  }

  client = new S3Client({
    region: 'auto',
    endpoint,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  });

  return client;
}

function sanitizeFilename(filename: string): string {
  const base = path.basename(filename).replace(/[^a-zA-Z0-9._-]/g, '_');
  return base || 'file';
}

function guessContentType(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  switch (ext) {
    case '.pdf':
      return 'application/pdf';
    case '.doc':
      return 'application/msword';
    case '.docx':
      return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    case '.jpg':
    case '.jpeg':
      return 'image/jpeg';
    case '.png':
      return 'image/png';
    case '.webp':
      return 'image/webp';
    default:
      return 'application/octet-stream';
  }
}

export async function uploadToR2(buffer: Buffer, options: UploadOptions) {
  const s3 = getClient();

  if (!env.r2.publicUrl) {
    throw new Error('R2_PUBLIC_URL is not configured. Set it to your R2 public bucket/domain URL.');
  }

  const safeName = sanitizeFilename(options.filename);
  const key = `${options.folder}/${Date.now()}-${crypto.randomUUID()}-${safeName}`;
  const contentType = options.contentType || guessContentType(options.filename);

  await s3.send(
    new PutObjectCommand({
      Bucket: env.r2.bucketName,
      Key: key,
      Body: buffer,
      ContentType: contentType,
    })
  );

  return {
    key,
    secure_url: `${env.r2.publicUrl}/${key}`,
    url: `${env.r2.publicUrl}/${key}`,
  };
}
