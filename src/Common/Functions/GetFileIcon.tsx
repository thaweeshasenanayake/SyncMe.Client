import { FILE_EXTENSIONS } from "../Constants";

export const getFileIconByExtension = (extension: FILE_EXTENSIONS | string | null) => {
  switch (extension?.toLowerCase()) {
    case FILE_EXTENSIONS.PDF:
      return "PDF";
    case FILE_EXTENSIONS.JPG:
    case FILE_EXTENSIONS.JPEG:
    case FILE_EXTENSIONS.PNG:
      return "Image";
    case FILE_EXTENSIONS.MP4:
      return "Video";
    case "folder":
      return "Folder";
    default:
      return "File";
  }
};
