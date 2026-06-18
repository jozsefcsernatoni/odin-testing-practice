const calculator=require("./calculator")

test("Add method works",()=>{

    //instantiate spyon
    const spy1=jest.spyOn(calculator.prototype,"add")
    const spy2=jest.spyOn(calculator.prototype,"substract")
    const spy3=jest.spyOn(calculator.prototype,"divide")
    const spy4=jest.spyOn(calculator.prototype,"multiply")
    
    //call function
    const tests=[
        {myvar:"add1",fn:"add",a:2,b:-3,res:-1},
        {myvar:"add2",fn:"add",a:2.1,b:3.5,res:5.6},
        {myvar:"add3",fn:"add",a:2.1,b:0,res:2.1},
        {myvar:"sub1",fn:"substract",a:2,b:3,res:-1},
        {myvar:"sub2",fn:"substract",a:2.1,b:3.5,res:-1.4},
        {myvar:"sub3",fn:"substract",a:2.1,b:0,res:2.1},
        {myvar:"div1",fn:"divide",a:3,b:-3,res:-1},
        {myvar:"div2",fn:"divide",a:2.1,b:3.5,res:0.6},
        {myvar:"div3",fn:"divide",a:2.1,b:0,res:undefined},
        {myvar:"mul1",fn:"multiply",a:3,b:-3,res:-9},
        {myvar:"mul2",fn:"multiply",a:2.1,b:3.5,res:7.35},
        {myvar:"mul3",fn:"multiply",a:2.1,b:0,res:0}
    ]
    tests.forEach(el => {
        el.myvar=calculator.prototype[el.fn](el.a,el.b)
    });
    
    //make sure that is called
    expect(spy1).toHaveBeenCalled()
    expect(spy2).toHaveBeenCalled()
    expect(spy3).toHaveBeenCalled()
    expect(spy4).toHaveBeenCalled()

    //test method
    tests.forEach(element => {
        
        if(element.res % 1) expect(element.myvar).toBeCloseTo(element.res)
        else expect(element.myvar).toBe(element.res) 
    });

    //reset mock
    spy1.mockRestore()
    spy2.mockRestore()
    spy3.mockRestore()
    spy4.mockRestore()
})