// Updated client - send JSON with base64
"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { UserRound } from "lucide-react"

export default function AvatarUpload({
  initialUrl,
  onUploaded,
}: {
  initialUrl?: string | null
  onUploaded: (url: string) => void
}) {
  const [isUploading, setIsUploading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(initialUrl ?? null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setPreviewUrl(initialUrl ?? null)
  }, [initialUrl])

  // Helper to convert file to base64
  function fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => {
        const result = reader.result as string
        const base64 = result.split(',')[1]
        resolve(base64)
      }
      reader.onerror = reject
    })
  }

  async function onFileChange(file: File | null) {
    if (!file) return 
    
    setIsUploading(true)
    setError(null) 
    
    try {
      // Convert file to base64
      const base64Data = await fileToBase64(file)

      const payload = {
        name: file.name,
        type: file.type,
        data: base64Data,
        metadata: {
          visibility: "PUBLIC"
        }
      }

      const response = await fetch("/api/dropaphi/upload", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload)
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Upload failed")
      }

      const data = await response.json()
      
      if (!data.success || !data.data?.url) {
        throw new Error(data.message || "Upload failed")
      }
 
      setPreviewUrl(data.data.url)
      onUploaded(data.data.url)
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed")
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-center">
        {previewUrl ? (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            aria-label={isUploading ? "Uploading profile image" : "Change profile image"}
            className="relative h-16 w-16 overflow-hidden rounded-full border border-border bg-background transition hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed"
          >
            <Image
              src={previewUrl}
              alt=""
              fill
              className="object-cover"
              sizes="64px"
            />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            aria-label={isUploading ? "Uploading profile image" : "Upload profile image"}
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition hover:bg-muted disabled:cursor-not-allowed"
          >
            <UserRound className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        disabled={isUploading}
        onChange={(e) => onFileChange(e.target.files?.[0] ?? null)}
      />
      {error ? <p className="mt-1 text-xs text-red-500">{error}</p> : null}
    </div>
  )
}