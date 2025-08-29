window.onload = ()=>{
    function buildClock(){
        const date=new Date();
        let hours= date.getHours(); // hours 
        let minutes= date.getMinutes();
        let second = date.getSeconds();

        hours = hours<10 ? "0"+hours : hours;
        minutes= minutes<10 ? "0"+minutes:minutes;
        second = second<10? "0"+second:second;

        document.querySelector('#clock_hours').innerText = hours;
        document.querySelector('#clock_minutes').innerText = minutes;
        document.querySelector('#clock_seconds').innerText = second;
        
        setTimeout(buildClock,1000);
    
    
    }
    buildClock();
}
