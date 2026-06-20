    var btn=document.querySelector(".main-container");
    var key=document.querySelector(".key");
    var words=document.querySelector(".words");
    var re=document.querySelector(".re");
    var f=0;
    var s=1;
    var aboutit=document.querySelector(".me");
    var selfit=document.querySelector(".self");
    var namesit=document.querySelector(".names");
    var mailit=document.querySelector(".mail");
    var second=document.querySelector(".second");
    var card=document.querySelector(".card");
    var b=document.querySelector(".btn");
    var g=document.querySelector(".ans");
    var score=document.querySelector(".score");
    var PA=0;
    var hints=document.querySelector(".hint");
    var answers=document.querySelector(".answers");
    var vidaigal=document.querySelector(".vidai");
    var aaa=document.querySelector(".aaa");
    var about=document.querySelector(".about");
    var z=0;
    var toggle2=document.querySelector(".toggle2");
    var light=document.querySelector(".light");
    var darkk=document.querySelector(".dark")
    var over=document.querySelector(".over");
    var overlay=document.querySelector(".overlay");
    var list=document.querySelector(".list");
    var list2=document.querySelector(".list2");
    var list3=document.querySelector(".list3");
    var play=document.querySelector(".play");
    var stopit=document.querySelector(".stop")
    var list4=document.querySelector(".list4");
    var navi=document.querySelector(".navigation");
    one();
    function update()
    {
        var ipt=document.querySelector(".input");
        var ans=ipt.value;
        key.textContent=ipt.value;
    }
    function check()
    {
        var ipt=document.querySelector(".input");
        var ans=ipt.value;
        var AP=["america","mango","saturn","europe","twintowers","russia","doraemon","peacock","spaceship","temple"];
        if(ans.toLowerCase().trim().replaceAll(" ","")==AP[f]){
            words.textContent="Right!";
            f++;
            ipt.value="";
            b.style.display="block";
            g.style.display="none";
            PA++;
            score.textContent="Score: "+PA;
        }
        else{
            words.textContent="Wrong!";
        }
        if(f>9){
            words.textContent="Game Over!"
            b.style.display="none";
        }
}
var meee=document.querySelector(".me");
function change()
{
    if(s==2)
    {
        two();
    }
    else if(s==3)
    {
        three();
    }
    else if(s==4)
    {
        four();
    }
    else if(s==5)
    {
        five();
    }
    else if(s==6)
    {
        six();
    }
    else if(s==7)
    {
        seven();
    }
    else if(s==8)
    {
        eight();
    }
    else if(s==9)
    {
        nine();
    }
    else if(s==10)
    {
        ten();
    }
}
var numbers=document.querySelector(".numbers");
function one()
{
    re.textContent="miearca";
    words.textContent="";
    s++;
    key.textContent="....";
    g.style.display="block";
    b.style.display="none";
    answers.style.display="none";
    hints.setAttribute("onclick","hint()");
}
function two()
{
    numbers.textContent="2";
    re.textContent="agnom";
    words.textContent="";
    s++;
    key.textContent="....";
    g.style.display="block";
    b.style.display="none";
    answers.style.display="none";
    hints.setAttribute("onclick","hint()");
}
function three()
{
    numbers.textContent="3";
    re.textContent="ntrsua";
    words.textContent="";
    s++;
    key.textContent="....";
    g.style.display="block";
    b.style.display="none";
    answers.style.display="none";
    hints.setAttribute("onclick","hint()");
}
function four()
{
    numbers.textContent="4";
    re.textContent="peorue";
    words.textContent="";
    s++;
    key.textContent="....";
    g.style.display="block";
    b.style.display="none";
    answers.style.display="none";
    hints.setAttribute("onclick","hint()");
}
function five()
{
    numbers.textContent="5";
    re.textContent="wnit sretow";
    words.textContent="";
    s++;
    key.textContent="....";
    g.style.display="block";
    b.style.display="none";
    answers.style.display="none";
    hints.setAttribute("onclick","hint()");
}
function six()
{
    numbers.textContent="6";
    re.textContent="asruis";
    words.textContent="";
    s++;
    key.textContent="....";
    g.style.display="block";
    b.style.display="none";
    answers.style.display="none";
    hints.setAttribute("onclick","hint()");
}
function seven()
{
    numbers.textContent="7";
    re.textContent="oedonarm";
    words.textContent="";
    s++;
    key.textContent="....";
    g.style.display="block";
    b.style.display="none";
    answers.style.display="none";
    hints.setAttribute("onclick","hint()");
}
function eight()
{
    numbers.textContent="8";
    re.textContent="ocakpec";
    words.textContent="";
    s++;
    key.textContent="....";
    g.style.display="block";
    b.style.display="none";
    answers.style.display="none";
    hints.setAttribute("onclick","hint()");
}
function nine()
{
    numbers.textContent="9";
    re.textContent="pscaeship";
    words.textContent="";
    s++;
    key.textContent="....";
    g.style.display="block";
    b.style.display="none";
    answers.style.display="none";
    hints.setAttribute("onclick","hint()");
}
function ten()
{
    numbers.textContent="10";
    re.textContent="eplemt";
    words.textContent="";
    s++;
    key.textContent="....";
    g.style.display="block";
    b.style.display="none";
    answers.style.display="none";
    hints.setAttribute("onclick","hint()");
}
APAP=["Land of Opportunities","Tropical King","Gas Giant","Home of Many Empires","Famous Landmark","Nine Time Zones","Anime Character","Monsoon Dancer","Space Vehicle","Devotion"];
function hint(){
    answers.style.display="block";
    answers.textContent=APAP[f];
    hints.removeAttribute("onclick","hint()");
}
var anns1=document.querySelector(".anns1");
var anns2=document.querySelector(".anns2");
var anns3=document.querySelector(".anns3");
var anns4=document.querySelector(".anns4");
var anns5=document.querySelector(".anns5");
var anns6=document.querySelector(".anns6");
var anns7=document.querySelector(".anns7");
var anns8=document.querySelector(".anns8");
var anns9=document.querySelector(".anns9");
var anns10=document.querySelector(".anns10");
function ansone(){
    var one=document.querySelector(".anns1");
    one.textContent="America";
    anns2.textContent="Question 2";
    anns3.textContent="Question 3";
    anns4.textContent="Question 4";
    anns5.textContent="Question 5";
    anns6.textContent="Question 6";
    anns7.textContent="Question 7";
    anns8.textContent="Question 8";
    anns9.textContent="Question 9";
    anns10.textContent="Question 10";
}
function anstwo(){
    var two=document.querySelector(".anns2");
    two.textContent="Mango";
    anns1.textContent="Question 1";
    anns3.textContent="Question 3";
    anns4.textContent="Question 4";
    anns5.textContent="Question 5";
    anns6.textContent="Question 6";
    anns7.textContent="Question 7";
    anns8.textContent="Question 8";
    anns9.textContent="Question 9";
    anns10.textContent="Question 10";
}
function ansthree(){
    var three=document.querySelector(".anns3");
    three.textContent="Saturn";
    anns2.textContent="Question 2";
    anns1.textContent="Question 1";
    anns4.textContent="Question 4";
    anns5.textContent="Question 5";
    anns6.textContent="Question 6";
    anns7.textContent="Question 7";
    anns8.textContent="Question 8";
    anns9.textContent="Question 9";
    anns10.textContent="Question 10";
}
function ansfour(){
    var four=document.querySelector(".anns4");
    four.textContent="Europe";
    anns2.textContent="Question 2";
    anns3.textContent="Question 3";
    anns1.textContent="Question 1";
    anns5.textContent="Question 5";
    anns6.textContent="Question 6";
    anns7.textContent="Question 7";
    anns8.textContent="Question 8";
    anns9.textContent="Question 9";
    anns10.textContent="Question 10";
}
function ansfive(){
    var five=document.querySelector(".anns5");
    five.textContent="Twin Towers";
    anns2.textContent="Question 2";
    anns3.textContent="Question 3";
    anns4.textContent="Question 4";
    anns1.textContent="Question 1";
    anns6.textContent="Question 6";
    anns7.textContent="Question 7";
    anns8.textContent="Question 8";
    anns9.textContent="Question 9";
    anns10.textContent="Question 10";
}
function anssix(){
    var six=document.querySelector(".anns6");
    six.textContent="Russia";
    anns2.textContent="Question 2";
    anns3.textContent="Question 3";
    anns4.textContent="Question 4";
    anns5.textContent="Question 5";
    anns1.textContent="Question 1";
    anns7.textContent="Question 7";
    anns8.textContent="Question 8";
    anns9.textContent="Question 9";
    anns10.textContent="Question 10";
}
function ansseven(){
    var seven=document.querySelector(".anns7");
    seven.textContent="Doraemon";
    anns2.textContent="Question 2";
    anns3.textContent="Question 3";
    anns4.textContent="Question 4";
    anns5.textContent="Question 5";
    anns6.textContent="Question 6";
    anns1.textContent="Question 1";
    anns8.textContent="Question 8";
    anns9.textContent="Question 9";
    anns10.textContent="Question 10";
}
function anseight(){
    var eight=document.querySelector(".anns8");
    eight.textContent="Peacock";
    anns2.textContent="Question 2";
    anns3.textContent="Question 3";
    anns4.textContent="Question 4";
    anns5.textContent="Question 5";
    anns6.textContent="Question 6";
    anns7.textContent="Question 7";
    anns1.textContent="Question 1";
    anns9.textContent="Question 9";
    anns10.textContent="Question 10";
}
function ansnine(){
    var nine=document.querySelector(".anns9");
    nine.textContent="Spaceship";
    anns2.textContent="Question 2";
    anns3.textContent="Question 3";
    anns4.textContent="Question 4";
    anns5.textContent="Question 5";
    anns6.textContent="Question 6";
    anns7.textContent="Question 7";
    anns8.textContent="Question 8";
    anns1.textContent="Question 1";
    anns10.textContent="Question 10";
}
function ansten(){
    var ten=document.querySelector(".anns10");
    ten.textContent="Temple";
    anns2.textContent="Question 2";
    anns3.textContent="Question 3";
    anns4.textContent="Question 4";
    anns5.textContent="Question 5";
    anns6.textContent="Question 6";
    anns7.textContent="Question 7";
    anns8.textContent="Question 8";
    anns9.textContent="Question 9";
    anns1.textContent="Question 1";
}
function vidai()
{
    aaa.style.display="grid";
    vidaigal.style.display="none";
    about.removeAttribute("onclick","mee()");
}
function closee(){
    aaa.style.display="none";
    vidaigal.style.display="flex";
    about.setAttribute("onclick","mee()");
    anns1.textContent="Question 1";
    anns2.textContent="Question 2";
    anns3.textContent="Question 3";
    anns4.textContent="Question 4";
    anns5.textContent="Question 5";
    anns6.textContent="Question 6";
    anns7.textContent="Question 7";
    anns8.textContent="Question 8";
    anns9.textContent="Question 9";
    anns10.textContent="Question 10";
}
function mee(){
    meee.style.display="flex";
    vidaigal.removeAttribute("onclick","vidai()");
    play.removeAttribute("onclick","play()");
}
function enough()
{
    meee.style.display="none";
    vidaigal.setAttribute("onclick","vidai()")
    play.setAttribute("onclick","plays()");
}
function dark(){
    if(z==0)
    {
        btn.style.backgroundColor="snow";
        z=1;
        toggle2.style.left="60%";
        toggle2.style.transition="0.2s ease-in-out";
        light.style.color="blueviolet";
        light.style.transition="0.2s ease-in-out";
        darkk.style.color="blueviolet";
        darkk.style.transition="0.2s ease-in-out";
        over.style.borderColor="black";
        list.style.color="black";
        list2.style.color="black";
        list3.style.color="black";
        overlay.style.color="black";
        list.style.borderColor="black";
        list2.style.borderColor="black";
        list3.style.borderColor="black";
        list4.style.backgroundColor="black";
        list4.style.color="white";
        over.style.boxShadow="0 0 20px black";
        over.style.transition="0.2s ease-int-out";
        card.style.background="snow";
        second.style.background="snow";
        card.style.transition="0.2s ease-in-out";
        second.style.transition="0.2s ease-in-out";
        aboutit.style.color="black";
        selfit.style.color="black";
        namesit.style.color="black";
        aboutit.style.border="2px solid black";
        mailit.style.color="black";
        selfit.style.border="2px solid black";
        mailit.style.border="2px solid black";
        namesit.style.border="2px solid black";
        stopit.style.color="white";
        stopit.style.backgroundColor="black";
        stopit.style.boxShadow="0 0 20px black";
        stopit.style.border="2px solid black";
        navi.style.backgroundColor="snow";
        navi.style.transition="0.2s ease-in-out";
    }
    else{
        btn.style.backgroundColor="black";
        z=0;
        toggle2.style.left="0%";
        toggle2.style.transition="0.2s ease-in-out";
        light.style.color="white";
        light.style.transition="0.2s ease-in-out";
        darkk.style.color="white";
        darkk.style.transition="0.2s ease-in-out";
        over.style.borderColor="white";
        list.style.color="white";
        list2.style.color="white";
        list3.style.color="white";
        overlay.style.color="white";
        list.style.borderColor="white";
        list2.style.borderColor="white";
        list3.style.borderColor="white";
        over.style.boxShadow="0 0 20px white";
        over.style.transition="0.2s ease-int-out";
        list4.style.backgroundColor="white";
        list4.style.color="black";
        second.style.background="linear-gradient(135deg,black,#111111,black)";
        card.style.background="linear-gradient(135deg,black,#111111,black)";
        card.style.transition="0.2s ease-in-out";
        second.style.transition="0.2s ease-in-out";
        aboutit.style.color="white";
        aboutit.style.border="2px solid white";
        selfit.style.border="2px solid white";
        selfit.style.color="white";
        namesit.style.color="white";
        namesit.style.border="2px solid white";
        mailit.style.border="2px solid white";
        mailit.style.color="white";
        stopit.style.color="black";
        stopit.style.backgroundColor="white";
        stopit.style.boxShadow="0 0 20px white";
        stopit.style.border="2px solid white";
        navi.style.backgroundColor="black";
        navi.style.transition="0.2s ease-in-out";
}
}
function plays(){
    over.style.display="flex";
    list4.style.display="flex";
    vidaigal.removeAttribute("onclick");
    about.removeAttribute("onclick");
}
function playss(){
    over.style.display="none";
    list4.style.display="none";
    vidaigal.setAttribute("onclick","vidai()");
    about.setAttribute("onclick","mee()");
}
function rstart(){
    f=0;
    s=1;
    PA=0;
    score.textContent="Score: "+PA;
    numbers.textContent="1";
    one();
}
//Developed By Pavanesh S
//Mail:pavaneshsaminathan@gmail.com
//Happy to Share it :)