let obj =
{ 
    x:10,
    y:20,
    z:30
}
console.log(Object.keys(obj));
console.log(Object.values(obj));
console.log(Object.entries(obj));
//object.freeze() vs object.seal()
/* object.freeze(obj);//immutable object
obj.x=90;//❌
obj.newValue=true;//❌
delete obj.z//❌
Object.freeze(obj);//{x:10;y:20,z:30}*/
Object.seal(obj);
obj.x = 90;//✅update
obj.newValue=true;//❌
delete obj.z//❌
console.log(obj);//{x:10,y:20,z:30}

