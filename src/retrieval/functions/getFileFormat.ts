export function getFileFormat(name: string, mimeType?: string): string {

    const extension = name.match(/\.([^.]+)$/);

    if (extension) {
        return extension[1] ?? "Unknown";
    }

    if (mimeType) {
        const mimeFormat = mimeType.split("/").pop();

        if (mimeFormat && mimeFormat !== "octet-stream") {
            return mimeFormat;
        }
    }

    return "Unknown";
}