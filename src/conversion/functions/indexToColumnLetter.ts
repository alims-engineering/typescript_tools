export function indexToColumnLetter(index: number): string {
    let column = ''
    let n = index + 1

    while (n > 0) {
        const remainder = (n - 1) % 26

        column =
            String.fromCharCode(65 + remainder) +
            column

        n = Math.floor((n - 1) / 26)
    }

    return column
}

