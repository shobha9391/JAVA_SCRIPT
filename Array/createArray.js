//homo same values
let homo = [1,4,5,6,NaN,Infinity,4.5,-99,6.888];
for(let i=0;i<homo.length;i++)
{
    console.log()
}
console.log(homo.length);
console.log(homo[3]);
console.log(homo[8]);
console.log(homo[homo.length-1]);
let homo1 = [true,false];
let homo2 = ['hi',"hello",`welcome`];
//hetro combination of different value
let hetre =[1,"one",null,undefined,true];
//add//update
hetre[0]=9.9;//updatesss
hetre[5]=false;//add
console.log(homo);
//delete
delete hetre[1]//"replce the index with empty"
console.log(hetre[1]);
console.log(hetre);

//let mustKnow = [1,2];
//mustKnow[9]="hello";
//mustKnow[4]="hi";
//console.log(mustKnow);
// [1,2,empty*2,"hii",empty*4,"hello"]
let nestedArray=[1,2,[4,[5,6]],9];
let output = [[[[]]]];
console.log(output.length[1]);
console.log(nestedArray[2][0]);
console.log(nestedArray[2][1][1]);

