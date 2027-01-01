import { useState } from "react";
import { toast } from "react-toastify";
import CloseIcon from "../assets/CloseIcon";
import ImageIcon from "../assets/ImageIcon";
import { uploadFile } from "../services/posts";
import { isVideo } from "../utils/media";
import Loader from "./Loader";

const MAX_SIZE = 10 * 1024 * 1024;

const getFileError = (file) => {
  if (!/^(image|video)\//.test(file.type)) {
    return `${file.name} is not an image or video`;
  }
  if (file.size > MAX_SIZE) return `${file.name} is larger than 10MB`;
  return null;
};

function MediaUpload({ media, onChange }) {
  const [showLoader, setShowLoader] = useState(false);

  const handleFiles = async (files) => {
    const validFiles = files.filter((file) => {
      const error = getFileError(file);
      if (error) toast.error(error);
      return !error;
    });
    if (validFiles.length === 0) return;

    setShowLoader(true);
    const results = await Promise.allSettled(validFiles.map(uploadFile));
    setShowLoader(false);

    const urls = [];
    results.forEach((result, index) => {
      if (result.status === "fulfilled") urls.push(result.value.url);
      else toast.error(`Could not upload ${validFiles[index].name}`);
    });
    if (urls.length > 0) onChange([...media, ...urls]);
  };

  const handleSelect = (event) => {
    const files = [...event.target.files];
    event.target.value = "";
    handleFiles(files);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    handleFiles([...event.dataTransfer.files]);
  };

  return (
    <>
      <div>
        <p className="mb-2 text-sm text-gray-600">Upload Image or Video</p>
        <label
          onDragOver={(event) => event.preventDefault()}
          onDrop={handleDrop}
          className="flex cursor-pointer flex-col items-center rounded-lg border-2 border-dashed border-gray-200 px-4 py-6 text-center focus-within:border-indigo-600"
        >
          <input
            type="file"
            multiple
            accept="image/*,video/*"
            onChange={handleSelect}
            className="sr-only"
          />
          <ImageIcon className="size-10 text-gray-300" />
          <span className="mt-1.5 text-sm text-gray-700">
            <span className="text-indigo-600">Upload a file</span> or drag and
            drop
          </span>
          <span className="text-xs text-gray-400">
            Images or videos up to 10MB
          </span>
        </label>
      </div>

      {media.length > 0 && (
        <div>
          <p className="mb-2 text-sm text-gray-600">File Preview</p>
          <div className="flex flex-wrap gap-4">
            {media.map((url) => (
              <div key={url} className="relative size-40">
                {isVideo(url) ? (
                  <video
                    src={url}
                    controls
                    preload="metadata"
                    className="size-full rounded-xl object-cover"
                  />
                ) : (
                  <img
                    src={url}
                    alt=""
                    className="size-full rounded-xl object-cover"
                  />
                )}
                <button
                  type="button"
                  aria-label="Remove file"
                  onClick={() => onChange(media.filter((item) => item !== url))}
                  className="absolute top-2 right-2 flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-red-600 shadow"
                >
                  <CloseIcon className="size-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      {showLoader && <Loader />}
    </>
  );
}

export default MediaUpload;
