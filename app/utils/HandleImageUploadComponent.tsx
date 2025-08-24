import { PiX } from "react-icons/pi";
import Imaged from "./Imaged";
import { toast } from "sonner";

type ImageState = {
  img: string | null;
  file: File | null;
};

type componentProps = {
  image: ImageState
  setImage: any
  isError: string
};

export default function HandleImageUploadComponent({ image, setImage, isError }: componentProps) {
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return toast.error("Upload a valid image");
    if (file.size > 2_000_000) return toast.error("File cannot exceed 2MB");

    setImage({
      img: URL.createObjectURL(file),
      file,
    });
  };

  const onClose = () => {
    setImage({ img: null, file: null });
  };

  return (
    <div className="relative w-full">
      {image.img && (
        <div className="absolute top-0 left-0 w-full bg-black/60 flex justify-end p-2 rounded-tr-lg rounded-tl-lg text-white text-xl">
          <PiX className="cursor-pointer" onClick={onClose} />
        </div>
      )}
      <label className="cursor-pointer">
        {!image.img ? (
          <div
            className={`border-2 ${
              isError ? "border-red-600" : "border-zinc-200"
            } cursor-pointer rounded-lg flex items-center justify-center flex-col gap-3 py-5`}
          >
            <div className="relative size-16">
              <Imaged src="/mechuser/featured-icon.svg" />
            </div>
            <div className="text-zinc-500 text-sm text-center">
              <span className="text-purple">Click to upload</span> or drag and drop
            </div>
            <div className="text-xs text-zinc-500 text-center">
              SVG, PNG, JPG or GIF (max. 800x400px)
            </div>
          </div>
        ) : (
          <img src={image.img} alt="NSpare" className="w-full h-[15rem] object-cover rounded-lg" />
        )}
        <input type="file" onChange={handleImageChange} hidden />
      </label>
      {isError && <div className="text-sm text-red-700">{isError}</div>}
    </div>
  );
}
