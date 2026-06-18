const analyzeArray=require("./analyzeArray")

test("Returns object with the correct result",()=>{
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({
   average: 4,
   min: 1,
   max: 8,
   length: 6
})
})