// <![CDATA[
window.onload = function(){
  var temp = document.createElement('p');
  temp.appendChild(document.createTextNode('lorem...'));
  for(var i = 0; i < 100; i++){
    document.body.appendChild( temp.cloneNode(true)  );
  }

  addEvent(document.body, 'keydown', keyDown);
  addEvent(window, 'keydown', keyDown);

}


function addEvent(obj, evType, fn){
  if(obj.addEventListener){
    obj.addEventListener(evType, fn, false);
    return true;
  }else if(obj.attachEvent){
    var r = obj.attachEvent("on"+evType, fn);
    return r;
  }
}


function keyDown(e){
  var ev = e||event;
  var key = ev.which||ev.keyCode;
  var esc = 0;

  switch(key){
  case 37: // left
  case 38: // up
  case 39: // right
  case 40: // down
  case 32: // space
     esc = 1;
  break;
  }
  if(esc && ev.preventDefault){
    ev.preventDefault();
  }
  return esc;
}

// ]]>