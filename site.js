const options = {Harness:"Основна", Glass:"Скло", Midnight:"Північ", Anime:"Аніме", Winter:"Новорічна", Minimal:"Мінімалізм", Dark:"Темна", OLED:"OLED"};
const art = document.querySelector("#art");
Object.entries(options).forEach(([file, label],index)=>{
  const button = document.createElement("button");
  const img = document.createElement("img");
  img.alt = label;
  img.src = "art/"+file+".png";
  button.append(img);
  button.title = label;
  button.setAttribute("aria-pressed",String(index===0));
  button.onclick = ()=>{
    for(const other of art.children) other.setAttribute("aria-pressed",String(other===button));
    document.querySelector("#iconName").textContent = label+" · "+(index+1)+" із 8";
    document.querySelector("#sample").src = img.src;
    if(matchMedia("(max-width:760px)").matches) document.querySelector("#sample").scrollIntoView({block:"nearest"});
  };
  art.append(button);
});
