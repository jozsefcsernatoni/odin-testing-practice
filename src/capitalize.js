function capitalize(str) {
    str=str.toLowerCase()
    let arr=Array.from(str)
    if(arr.length>0)
    {arr[0]=arr[0].toUpperCase()}
  return arr.join("")
}
module.exports = capitalize;