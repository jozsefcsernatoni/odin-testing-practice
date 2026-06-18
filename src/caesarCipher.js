module.exports=function caesarCipher(str,shift){
    let arr=Array.from(str) //(position+shift)%length
    let newstr=""
    arr.forEach(element => {
        if(/[a-z]/.test(element))  newstr+=cipher("lower",element,shift)
        else if(/[A-Z]/.test(element))  newstr+=cipher("upper",element,shift)
        else newstr+=element
    });

    
    return newstr
}

function cipher(casetype,char,move){
    let letter=""
    if(casetype==="lower") letter="a"
    else letter="A" 
        const letteraCode=letter.charCodeAt(0)
        const nrCharacters=26
        if(char.charCodeAt(0)+move<(letteraCode+nrCharacters))
        return String.fromCharCode(char.charCodeAt(0)+move)
        else
            return String.fromCharCode((char.charCodeAt(0)+move)-nrCharacters)
    }