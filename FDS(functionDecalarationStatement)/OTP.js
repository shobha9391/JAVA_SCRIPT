function getOTP()
{
    var otp ="";
    for(i=0;i<4;i++)
    {
        var res = Math.floor(Math.random()*8);
        otp +=res;
    }
    console.log(otp);
    alert(`otp is ${otp}`);
}