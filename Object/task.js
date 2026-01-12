let marker =
{
    ink:"black",
    brand:"camlin",
    price:25
}
console.log(marker);
console.log(marker["price"]);
marker.ink="black";
marker.shape="cylinder";
delete marker["brand"];
console.log(marker);