export function isVideoFile(file: File): boolean {
    const videoExtension = /\.(mp4|m4v|webm|ogv|ogg|mov|mkv|avi|wmv|flv|mpeg|mpg|3gp)$/i;

    return file.type.startsWith("video/") || videoExtension.test(file.name);
}