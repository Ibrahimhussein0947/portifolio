'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, X, Camera } from 'lucide-react';
import Image from 'next/image';

interface ImageUploadProps {
  onImageUpload: (imageUrl: string) => void;
  initialImage?: string;
}

export default function ImageUpload({ onImageUpload, initialImage }: ImageUploadProps) {
  const [preview, setPreview] = useState<string>(initialImage || '');
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (!file) return;

      setIsUploading(true);

      // In a real app, you would upload to a server here
      // For demo purposes, we'll create a local object URL
      const reader = new FileReader();

      reader.onloadend = () => {
        const result = reader.result as string;
        setPreview(result);
        onImageUpload(result);

        // Save to localStorage
        if (typeof window !== 'undefined') {
          localStorage.setItem('portfolioProfileImage', result);
        }

        setIsUploading(false);
      };

      reader.onerror = () => {
        setIsUploading(false);
        alert('Error reading file');
      };

      reader.readAsDataURL(file);
    },
    [onImageUpload],
  );

  const removeImage = () => {
    setPreview('');
    onImageUpload('');
    if (typeof window !== 'undefined') {
      localStorage.removeItem('portfolioProfileImage');
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
    },
    maxSize: 5 * 1024 * 1024, // 5MB
    multiple: false,
  });

  return (
    <div className='flex flex-col items-center gap-4'>
      <div className='relative profile-image-container'>
        {preview ? (
          <>
            <Image
              src={preview}
              alt='Profile'
              className='profile-image'
              width={200}
              height={200}
              priority
            />
            <div className='profile-image-overlay'>
              <div className='flex flex-col items-center gap-2'>
                <div {...getRootProps()} className='upload-button flex items-center gap-2'>
                  <input {...getInputProps()} />
                  <Camera className='w-5 h-5' />
                  Change Photo
                </div>
                <button
                  onClick={removeImage}
                  className='upload-button bg-red-500/10 text-red-600 hover:bg-red-500/20 flex items-center gap-2'
                >
                  <X className='w-5 h-5' />
                  Remove
                </button>
              </div>
            </div>
          </>
        ) : (
          <div
            {...getRootProps()}
            className='w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 cursor-pointer'
          >
            <input {...getInputProps()} />
            {isDragActive ? (
              <p className='text-primary font-semibold text-center'>Drop the image here...</p>
            ) : (
              <div className='flex flex-col items-center gap-3'>
                <div className='w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center'>
                  <Upload className='w-8 h-8 text-primary' />
                </div>
                <div className='text-center'>
                  <p className='font-semibold text-gray-700 dark:text-gray-300'>
                    Upload Profile Photo
                  </p>
                  <p className='text-sm text-gray-500 dark:text-gray-400'>
                    JPG, PNG, GIF up to 5MB
                  </p>
                </div>
                <button className='upload-button'>Choose File</button>
              </div>
            )}
          </div>
        )}

        {isUploading && (
          <div className='absolute inset-0 flex items-center justify-center bg-black/50 rounded-full'>
            <div className='w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin' />
          </div>
        )}
      </div>

      {preview && (
        <div className='text-center'>
          <p className='text-sm text-gray-600 dark:text-gray-400'>
            Click on the image to change or remove
          </p>
        </div>
      )}

      {/* Image validation message */}
      <div className='text-sm text-gray-500 dark:text-gray-400 text-center max-w-xs'>
        <p>Recommended: Square image, 500x500px, under 5MB</p>
      </div>
    </div>
  );
}
