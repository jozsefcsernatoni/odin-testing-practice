const reversestring=require("./reversestring")

test("Works with regular string",()=>{
    expect(reversestring("test")).toBe("tset")
})

test("Works with different case",()=>{
expect(reversestring("BaBel")).toBe("leBaB")
})

test("Works with punctuation and numbers", ()=>{
    expect(reversestring(".4leaF")).toBe("Fael4.")
})