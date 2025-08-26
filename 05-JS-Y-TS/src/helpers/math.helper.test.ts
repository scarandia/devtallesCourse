import { describe, expect, test } from 'vitest'
import { add, subtract } from './math.helper';


describe('add', () => {
    test('Should add two positive numbers', () => {
        const a = 2;
        const b = 2;

        const result = add(a, b);
        expect(result).toBe(a + b);
    })

    test('Should add two negative numbers', () => {
        const a = - 2;
        const b = - 3;

        const result = add(a, b);
        expect(result).toBe(a + b);
    })

    describe('subtract', () => {
        test('Should add two negative numbers', () => {
            const a = 10;
            const b = 18;

            const result = subtract(a, b);
            expect(result).toBe(a - b);
        })

        test('Should the smallest number should be subtracted from the biggest number', () => {
            const a = 10;
            const b = 15;
            
            if (a > b) {
                return a - b;
            } else {
                return b - a;
            }
        })

    });

});