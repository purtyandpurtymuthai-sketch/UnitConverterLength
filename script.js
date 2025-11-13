function calculate(){
    const number=parseFloat(document.getElementById("number").value);

    const unit1=document.getElementById("unit1").value;
    const unit2=document.getElementById("unit2").value;

    const show_result=document.getElementById("show-result");
    if(unit1==='milimeter' && unit2==='milimeter')
        show_result.innerText=number;
    else if(unit1==='milimeter' && unit2==='centimeter')
        show_result.innerText=number/10;
    else if(unit1==='milimeter' && unit2==='decimeter')
        show_result.innerText=number/100;
    else if(unit1==='milimeter' && unit2==='meter')
        show_result.innerText=number/100;
    else if(unit1==='milimeter' && unit2==='decameter')
        show_result.innerText=number/1000;
    else if(unit1==='milimeter' && unit2==='hectameter')
        show_result.innerText=number/10000;
    else if(unit1==='milimeter' && unit2==='kilometer')
        show_result.innerText=number/100000;
    else if(unit1==='centimeter' && unit2==='centimeter')
        show_result.innerText=number;
    else if(unit1==='centimeter' && unit2==='decimeter')
        show_result.innerText=number/10;
    else if(unit1==='centimeter' && unit2==='meter')
        show_result.innerText=number/100;
    else if(unit1==='centimeter' && unit2==='decameter')
        show_result.innerText=number/1000;
    else if(unit1==='centimeter' && unit2==='hectameter')
        show_result.innerText=number/10000;
    else if(unit1==='centimeter' && unit2==='kilometer')
        show_result.innerText=number/100000;
    else if(unit1==='decimeter' && unit2==='decimeter')
        show_result.innerText=number;
    else if(unit1==='decimeter' && unit2==='meter')
        show_result.innerText=number/10;
    else if(unit1==='decimeter' && unit2==='decameter')
        show_result.innerText=number/100;
    else if(unit1==='decimeter' && unit2==='hectameter')
        show_result.innerText=number/1000;
    else if(unit1==='decimeter' && unit2==='kilometer')
        show_result.innerText=number/10000;
    else if(unit1==='meter' && unit2==='meter')
        show_result.innerText=number;
    else if(unit1==='meter' && unit2==='decameter')
        show_result.innerText=number/10;
    else if(unit1==='meter' && unit2==='hectameter')
        show_result.innerText=number/100;
    else if(unit1==='meter' && unit2==='kilometer')
        show_result.innerText=number/1000;
    else if(unit1==='decameter' && unit2==='decameter')
        show_result.innerText=number;
    else if(unit1==='decameter' && unit2==='hectameter')
        show_result.innerText=number/10;
    else if(unit1==='decameter' && unit2==='kilometer')
        show_result.innerText=number/100;
    else if(unit1==='hectameter' && unit2==='hectameter')
        show_result.innerText=number;
    else if(unit1==='hectameter' && unit2==='kilometer')
        show_result.innerText=number/10;
    else if (unit1==='kilometer' && unit2==='kilometer')
        show_result.innerText=number;
    else if(unit1==='kilometer' && unit2==='hectameter')
        show_result.innerText=number*10;
    else if(unit1==='kilometer' && unit2==='decameter')
        show_result.innerText=number*100;
    else if(unit1==='kilometer' && unit2==='meter')
        show_result.innerText=number*1000;        
    else if(unit1==='kilometer' && unit2==='decimeter')
        show_result.innerText=number*10000;
    else if(unit1==='kilometer' && unit2==='centimeter')
        show_result.innerText=number*100000;
    else if(unit1==='kilometer' && unit2==='milimeter')
        show_result.innerText=number*1000000;
    else if(unit1==='hectameter' && unit2==='decameter')
        show_result.innerText=number*10;
    else if(unit1==='hectameter' && unit2==='meter')
        show_result.innerText=number*100;
    else if(unit1==='hectameter' && unit2==='decimeter')
        show_result.innerText=number*1000;
    else if(unit1==='hectameter' && unit2==='centimeter')
        show_result.innerText=number*10000;
    else if(unit1==='hectameter' && unit2==='milimeter')
        show_result.innerText=number*100000;
    else if(unit1==='decameter' && unit2==='meter')
        show_result.innerText=number*10;
    else if(unit1==='decameter' && unit2==='decimeter')
        show_result.innerText=number*100;
    else if(unit1==='decameter' && unit2==='centimeter')
        show_result.innerText=number*1000;
    else if(unit1==='decameter' && unit2==='milimeter')
        show_result.innerText=number*10000;
    else if(unit1==='meter' && unit2==='decimeter')
        show_result.innerText=number*10;
    else if(unit1==='meter' && unit2==='centimeter')
        show_result.innerText=number*100;
    else if(unit1==='meter' && unit2==='milimeter')
        show_result.innerText=number*1000;
    else if(unit1==='decimeter' && unit2==='centimeter')
        show_result.innerText=number*10;
    else if(unit1==='decimeter' && unit2==='milimeter')
        show_result.innerText=number*100;
    else if(unit1==='centimeter' && unit2==='milimeter')
        show_result.innerText=number*10;
    else 
        show_result.innerText='error';
}