import { supabase } from '../config/supabase';

const BUCKET_NAME = 'product-images';

export const storageService = {
  /**
   * Upload image to Supabase Storage
   * @param {File} file - Image file to upload
   * @param {string} folder - Optional folder path
   * @returns {Promise<string>} Public URL of uploaded image
   */
  async uploadImage(file, folder = 'products') {
    try {
      // Validate file
      if (!file) {
        throw new Error('No file provided');
      }

      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
      if (!validTypes.includes(file.type)) {
        throw new Error('Invalid file type. Please upload JPG, PNG, WEBP, or GIF');
      }

      // Validate file size (max 5MB)
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (file.size > maxSize) {
        throw new Error('File too large. Maximum size is 5MB');
      }

      // Generate unique filename
      const fileExt = file.name.split('.').pop();
      const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from(BUCKET_NAME)
        .upload(fileName, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (error) throw error;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from(BUCKET_NAME)
        .getPublicUrl(data.path);

      return publicUrl;
    } catch (error) {
      console.error('Error uploading image:', error);
      throw error;
    }
  },

  /**
   * Delete image from Supabase Storage
   * @param {string} imageUrl - Full URL of image to delete
   * @returns {Promise<void>}
   */
  async deleteImage(imageUrl) {
    try {
      if (!imageUrl) return;

      // Extract file path from URL
      const urlParts = imageUrl.split(`${BUCKET_NAME}/`);
      if (urlParts.length < 2) return;

      const filePath = urlParts[1].split('?')[0]; // Remove query params

      // Delete from storage
      const { error } = await supabase.storage
        .from(BUCKET_NAME)
        .remove([filePath]);

      if (error) throw error;
    } catch (error) {
      console.error('Error deleting image:', error);
      // Don't throw - deletion failure shouldn't block other operations
    }
  },

  /**
   * Get public URL for an image
   * @param {string} filePath - Path to file in storage
   * @returns {string} Public URL
   */
  getPublicUrl(filePath) {
    const { data } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(filePath);

    return data.publicUrl;
  },

  /**
   * List all images in a folder
   * @param {string} folder - Folder path
   * @returns {Promise<Array>} List of files
   */
  async listImages(folder = 'products') {
    try {
      const { data, error } = await supabase.storage
        .from(BUCKET_NAME)
        .list(folder, {
          limit: 100,
          offset: 0,
          sortBy: { column: 'created_at', order: 'desc' }
        });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error listing images:', error);
      throw error;
    }
  }
};
