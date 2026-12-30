export function greatestCommonDivisor(
    ...values: number[]
): number {

    function gcd(a: number, b: number): number {
        return b === 0
            ? Math.abs(a)
            : gcd(b, a % b);
    }

    return values.reduce(gcd, 0);
}