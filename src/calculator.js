module.exports=class calculator{


    add(a,b){
        return a+b
    }

    substract(a,b){
        return a-b
    }

    divide(a,b){
        if(b!=0) return a/b
        else return undefined
    }

    multiply(a,b){
        return a*b
    }
}