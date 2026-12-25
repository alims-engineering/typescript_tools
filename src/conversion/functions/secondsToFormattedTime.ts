export function secondsToFormattedTime(
    seconds: number,
    separator: string = ":"
): string {
    if (!Number.isFinite(seconds) || seconds < 0) {
        return `00${separator}00`;
    }

    const total = Math.floor(seconds);

    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const remaining = total % 60;

    const mm = String(minutes).padStart(2, "0");
    const ss = String(remaining).padStart(2, "0");

    return hours > 0
        ? `${hours}${separator}${mm}${separator}${ss}`
        : `${mm}${separator}${ss}`;
}