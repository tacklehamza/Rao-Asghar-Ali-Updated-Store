import { useState, useRef } from 'react';
import { storageService } from '../services/storageService';

const ImageUpload = ({ currentImage, onImageUploaded, onImageRemoved }) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(currentImage || null);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setError(null);

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (!validTypes.includes(file.type)) {
      setError('Invalid file type. Please upload JPG, PNG, WEBP, or GIF');
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      setError('File too large. Maximum size is 5MB');
      return;
    }

    // Show preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);

    // Upload to Supabase
    setUploading(true);
    try {
      const imageUrl = await storageService.uploadImage(file);
      onImageUploaded(imageUrl);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to upload image');
      setPreview(currentImage);
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = async () => {
    if (!window.confirm('Are you sure you want to remove this image?')) {
      return;
    }

    try {
      if (currentImage) {
        await storageService.deleteImage(currentImage);
      }
      setPreview(null);
      onImageRemoved();
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (err) {
      console.error('Error removing image:', err);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="image-upload-container">
      <label className="image-upload-label">Product Image</label>
      
      <div className="image-upload-area">
        {preview ? (
          <div className="image-preview">
            <img src={preview} alt="Product preview" />
            <div className="image-overlay">
              <button
                type="button"
                onClick={handleButtonClick}
                className="btn btn-secondary btn-sm"
                disabled={uploading}
              >
                Change Image
              </button>
              <button
                type="button"
                onClick={handleRemoveImage}
                className="btn btn-danger btn-sm"
                disabled={uploading}
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div className="image-upload-placeholder" onClick={handleButtonClick}>
            <div className="upload-icon">📷</div>
            <p>Click to upload image</p>
            <span className="upload-hint">JPG, PNG, WEBP or GIF (max 5MB)</span>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />

      {uploading && (
        <div className="upload-progress">
          <span className="spinner-small"></span>
          <span>Uploading image...</span>
        </div>
      )}

      {error && (
        <div className="upload-error">
          ⚠️ {error}
        </div>
      )}

      <p className="upload-info">
        💡 Tip: Use high-quality images for better product presentation
      </p>
    </div>
  );
};

export default ImageUpload;
