export const downloadFile = async (downloadUrl: string, fileNameWithExtension: string): Promise<boolean> => {
  try {
    const response = await fetch(downloadUrl);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = fileNameWithExtension;
    link.click();

    window.URL.revokeObjectURL(blobUrl);

    // Return true to indicate success
    return true;
  } catch (error) {
    console.error("Error downloading file:", error);

    // Return false to indicate failure
    return false;
  }
};
