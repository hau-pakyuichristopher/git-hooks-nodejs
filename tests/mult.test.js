const sum = require('../src/mult')

it('should return correct sum', () => {
    const result = sum(2, 5)
    expect(result).toBe(10)
})