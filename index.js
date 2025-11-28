function timer(duration,onComplete) 
{
    setTimeout(() => {
        onComplete(`Timer of ${duration}miliseconds is finished.`);
    },duration);
}
timer(3000, function(message){
    console.log(message);
});