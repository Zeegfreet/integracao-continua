import { describe, expect, test } from "vitest"
import Calculator from "./calc.js"

const makeSut = () => {
    return Calculator
}


describe("Testa calculadora", () => {
    const sut = makeSut()

    describe("Soma", () => {
        test("Deve retornar o resultado da soma", () => {
            const a = 10
            const b = 100
            const expectedResult = 110
            const result = sut.sum(a, b)
            expect(result).toEqual(expectedResult)
        })

        test("Deve somar números negativos", () => {
            expect(sut.sum(-10, -20)).toBe(-30)
        })

        test("Deve somar números decimais", () => {
            expect(sut.sum(0.1, 0.2)).toBeCloseTo(0.3)
        })
    })

    describe("Subtração", () => {
        test("Deve retornar o resultado da subtração", () => {
            expect(sut.subtract(100, 10)).toBe(90)
        })

        test("Deve retornar negativo quando o segundo número é maior", () => {
            expect(sut.subtract(10, 100)).toBe(-90)
        })
    })

    describe("Multiplicação", () => {
        test("Deve retornar o resultado da multiplicação", () => {
            expect(sut.multiply(6, 7)).toBe(42)
        })

        test("Deve retornar zero ao multiplicar por zero", () => {
            expect(sut.multiply(5, 0)).toBe(0)
        })
    })

    describe("Divisão", () => {
        test("Deve retornar o resultado da divisão", () => {
            expect(sut.divide(100, 10)).toBe(10)
        })

        test("Deve retornar decimal quando a divisão não é exata", () => {
            expect(sut.divide(1, 3)).toBeCloseTo(0.333, 3)
        })

        test("Deve lançar erro ao dividir por zero", () => {
            expect(() => sut.divide(10, 0)).toThrow("Não é possível dividir por zero")
        })
    })
})
