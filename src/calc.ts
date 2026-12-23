

export default class Calculator {
    static sum(a: number, b: number){
        return a + b
    }

    static subtract(a: number, b: number){
        return a - b
    }

    static multiply(a: number, b: number){
        return a * b
    }

    static divide(a: number, b: number){
        if (b === 0) {
            throw new Error("Não é possível dividir por zero")
        }
        return a / b
    }
}
