// Image upload hook reads a selected file as a base64 URL for instant preview.
import { useState } from "react";

export function useImageUpload(onUpload) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  function handleImageChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose a valid image file.");
      return;
    }

    setIsUploading(true);
    setError("");

    const reader = new FileReader();
    reader.onload = () => {
      onUpload(reader.result);
      setIsUploading(false);
    };
    reader.onerror = () => {
      setError("Image upload failed. Please try again.");
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  }

  return { error, handleImageChange, isUploading };
}
