'use client'

import { useRef, useState, useCallback } from 'react'
import { Upload, X, Check, Image as ImageIcon } from 'lucide-react'
import AccessibleButton from './AccessibleButton'
import { getVoiceGuidance } from '@/lib/speech'

interface ImageUploadProps {
  onUpload: (imageData: string) => void
  onCancel: () => void
}

export default function ImageUpload({ onUpload, onCancel }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file.')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      setError('Image is too large. Please select an image under 10MB.')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setPreviewImage(result)
      setError(null)

      const voice = getVoiceGuidance()
      voice.speak('Image loaded. Please review it or choose a different one.')
    }
    reader.readAsDataURL(file)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragging(false)

      const file = e.dataTransfer.files[0]
      if (file) {
        handleFile(file)
      }
    },
    [handleFile]
  )

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleFile(file)
    }
  }

  const confirmUpload = () => {
    if (previewImage) {
      onUpload(previewImage)
    }
  }

  const clearPreview = () => {
    setPreviewImage(null)
    if (inputRef.current) {
      inputRef.current.value = ''
    }
  }

  return (
    <div className="bg-white rounded-3xl shadow-lg p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
        Upload Your Photo
      </h2>
      <p className="text-lg text-gray-600 text-center mb-6">
        Upload a photo showing your full body standing naturally.
        Make sure you&apos;re visible from head to toe.
      </p>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6 text-center">
          <p className="text-lg text-red-700">{error}</p>
        </div>
      )}

      {previewImage ? (
        <div className="mb-6">
          <div className="relative aspect-video bg-gray-100 rounded-2xl overflow-hidden">
            <img
              src={previewImage}
              alt="Uploaded posture"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      ) : (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => inputRef.current?.click()}
          className={`
            relative aspect-video rounded-2xl border-3 border-dashed transition-colors cursor-pointer
            flex flex-col items-center justify-center gap-4
            ${isDragging ? 'border-teal-500 bg-teal-50' : 'border-gray-300 bg-gray-50 hover:border-teal-400 hover:bg-teal-50/50'}
          `}
        >
          <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center">
            <ImageIcon size={40} className="text-teal-600" />
          </div>
          <div className="text-center">
            <p className="text-xl font-medium text-gray-700">
              Click to upload or drag and drop
            </p>
            <p className="text-lg text-gray-500 mt-2">
              PNG, JPG up to 10MB
            </p>
          </div>
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleInputChange}
        className="hidden"
      />

      <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
        {previewImage ? (
          <>
            <AccessibleButton
              variant="outline"
              size="large"
              icon={<X size={24} />}
              onClick={clearPreview}
            >
              Choose Different
            </AccessibleButton>
            <AccessibleButton
              variant="primary"
              size="large"
              icon={<Check size={24} />}
              onClick={confirmUpload}
            >
              Use This Photo
            </AccessibleButton>
          </>
        ) : (
          <>
            <AccessibleButton
              variant="outline"
              size="large"
              icon={<X size={24} />}
              onClick={onCancel}
            >
              Cancel
            </AccessibleButton>
            <AccessibleButton
              variant="primary"
              size="large"
              icon={<Upload size={24} />}
              onClick={() => inputRef.current?.click()}
            >
              Select Photo
            </AccessibleButton>
          </>
        )}
      </div>
    </div>
  )
}
