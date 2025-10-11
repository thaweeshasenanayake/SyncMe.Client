import axios from "axios";

interface DownloadFileWithProgressProps {
  blobUrl: string;
  fileName: string;
  setProgress: React.Dispatch<React.SetStateAction<number>>;
  setIsDownloading: React.Dispatch<React.SetStateAction<boolean>>;
}

export const downloadFileWithProgress = async (props: DownloadFileWithProgressProps) => {
  const { blobUrl, fileName, setIsDownloading, setProgress } = props;
  try {
    setIsDownloading(true);
    setProgress(0);

    const response = await axios.get(blobUrl, {
      responseType: "blob",
      onDownloadProgress: (event) => {
        if (event.total) {
          const percentCompleted = Math.round((event.loaded / event.total) * 100);
          setProgress(percentCompleted);
        }
      },
    });

    // Create a blob URL
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();

    // Clean up
    link.parentNode?.removeChild(link);
    window.URL.revokeObjectURL(url);

    setIsDownloading(false);
    setProgress(100);
  } catch (error) {
    console.error("Error downloading the file:", error);
    setIsDownloading(false);
  }
};
