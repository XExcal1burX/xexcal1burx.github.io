/* Connects the Rust code (rust/src/lib.rs) to the site */
window.LOGIC=(function(){
  var x=null;
  try{
    var raw=atob(window.LOGIC_WASM),bytes=new Uint8Array(raw.length);
    for(var i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
    x=new WebAssembly.Instance(new WebAssembly.Module(bytes),{}).exports;
  }catch(e){console.warn('Rust code did not load, so the weather description is off.',e)}
  function num(n){return typeof n==='number'?n:NaN}

  return {
    /* Rust leaves the text in a buffer and returns its length */
    weatherLine:function(code,min,max){
      if(!x)return '';
      var n=x.weather_text(code,num(min),num(max));
      return new TextDecoder().decode(new Uint8Array(x.memory.buffer,x.buffer(),n));
    }
  };
})();
