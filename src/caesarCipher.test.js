const caesarCipher=require("./caesarCipher")

test("Works with lower case",()=>{
    expect(caesarCipher("abc",1)).toBe("bcd")
})

test("Works with upper case",()=>{
    expect(caesarCipher("ABC",1)).toBe("BCD")
})

test("Works with letters at the end of the list",()=>{
    expect(caesarCipher("xyz",3)).toBe("abc")
})

test("Works with letters at the end of the list",()=>{
    expect(caesarCipher("XYZ",3)).toBe("ABC")
})

test("Works with mixed chars",()=>{
    expect(caesarCipher("XyAb",3)).toBe("AbDe")
})

test("Works with special chars",()=>{
    expect(caesarCipher("xyz4.",3)).toBe("abc4.")
})

test("odin test 1",()=>{
    expect(caesarCipher("HeLLo",3)).toBe("KhOOr")
})

test("odin test 2",()=>{
    expect(caesarCipher("Hello, World!",3)).toBe("Khoor, Zruog!")
})