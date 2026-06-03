// ProfileImageUpload handles file selection and shows the current resume photo.
import { Camera } from "lucide-react";
import { useImageUpload } from "../../hooks/useImageUpload";

export default function ProfileImageUpload({ image, onChange }) {
  const { error, handleImageChange, isUploading } = useImageUpload(onChange);

  return (
    <div>
      <span className="label">Profile image</span>
      <label className="flex cursor-pointer items-center gap-4 rounded-lg border border-dashed border-slate-300 p-4 transition hover:border-teal-500 dark:border-slate-700">
        <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          {image ? (
            <img alt="Profile preview" className="h-full w-full object-cover" src={image} />
          ) : (
            <Camera className="h-6 w-6 text-slate-400" aria-hidden="true" />
          )}
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {isUploading ? "Uploading..." : "Upload a professional photo"}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">PNG or JPG files work best.</p>
          {error && <p className="mt-1 text-xs text-rose-500">{error}</p>}
        </div>
        <input accept="image/*" className="sr-only" onChange={handleImageChange} type="file" />
      </label>
    </div>
  );
}
