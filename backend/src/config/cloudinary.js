import { v2 as cloudinary } from 'cloudinary';
import { env } from './env.js';

cloudinary.config({
  cloud_name: env.cloudinaryCloudName,
  api_key: env.cloudinaryApiKey,
  api_secret: env.cloudinaryApiSecret,
  secure: true,
});

export async function uploadToCloudinary(filePath, options = {}) {
  const result = await cloudinary.uploader.upload(filePath, {
    folder: options.folder || 'chaitanya-portfolio',
    resource_type: options.resourceType || 'auto',
    use_filename: true,
    unique_filename: false,
    overwrite: true,
    ...options,
  });

  return {
    publicId: result.public_id,
    secureUrl: result.secure_url,
    format: result.format,
    resourceType: result.resource_type,
    bytes: result.bytes,
    width: result.width,
    height: result.height,
  };
}

export { cloudinary };
