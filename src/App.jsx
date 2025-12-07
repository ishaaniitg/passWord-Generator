import { useCallback, useEffect, useState , useRef } from "react"

function App() {
  const [len,setlen] = useState(8);
  const [num,setnum] = useState(false);
  const [char,setchar] = useState(false);
  const [password,setpassword] = useState();

  const passRef = useRef(null);

  const passGen = useCallback( ()=>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if(num) str += "123456789";
    if(char) str += "!@#$%^&*?~";
    for(let i=1;i<= len;i++){
      let idx = Math.floor(Math.random()*str.length+1);
      pass += str.charAt(idx);
    }
    setpassword(pass);
  } , [len,num,char,setpassword])

  const copypass = useCallback(()=>{
    passRef.current?.select();
    window.navigator.clipboard.writeText(password)
  } , [password])

  useEffect(()=>{
    passGen();
  }, [len,num,char,setpassword]);
  return (
   <div className="w-full max-w-lg mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-800">
    <h1 className="text-white text-center my-3 text-lg">Password Generator</h1>
   <div className="flex shadow rounded-lg overflow-hidden mb-4">
    <input type="text" ref={passRef} value={password} className="outline-none bg-white w-full py-1 px-3 text-gray-800"  placeholder="Password" readOnly/>

    <button onClick={copypass} className="outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0 cursor-pointer">Copy</button>
   </div>

   <div className="flex text-sm gap-x-2">

    <div className="flex items-center gap-x-1 ">
      <input type="range" min={6} max={100} value={len} className="cursor-pointer" onChange={(e)=>setlen(e.target.value)}/>
      <label>Length : {len}</label>
    </div>

    <div className="flex items-center gap-x-1">
      <input type="checkbox" defaultChecked = {num} id="numberInput" onChange={()=>{setnum(prev => !prev)}} />
      <label htmlFor="numberInput">Numbers</label>
    </div>

    <div className="flex items-center gap-x-1">
      <input type="checkbox" defaultChecked = {char} id="charInput" onChange={()=>{setchar(prev => !prev)}} />
      <label htmlFor="charInput">Characters</label>
    </div>

   </div>
   </div>
  )
}

export default App

