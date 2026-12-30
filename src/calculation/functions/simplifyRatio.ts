import { 
    greatestCommonDivisor 
} from
    "@alims-engineering/typescript_tools";

export function simplifyRatio(
    ...values: number[]
): number[] {

    const divisor = greatestCommonDivisor(...values);

    if (divisor === 0)
        return [...values];

    return values.map(value => value / divisor);
}