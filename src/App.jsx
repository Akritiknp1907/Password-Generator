import { useState, useCallback, useEffect, useRef } from 'react'
import { FaCopy, FaCheck } from 'react-icons/fa'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")
  const [copied, setCopied] = useState(false)

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let charIndex = Math.floor(Math.random() * str.length +1);
      pass += str.charAt(charIndex)
    }
    setPassword(pass)
    setCopied(false)
  }, [length, numberAllowed, charAllowed, setPassword])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password)
    setCopied(true)
    setTimeout(() => {
      setCopied(false)
    }, 2000);
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{
      background: 'linear-gradient(135deg, #a7b3ff, #f3e5f5, #b3f7f5)',
      backgroundSize: '400% 400%',
      animation: 'gradient-animation 15s ease infinite',
    }}>
      <style>
        {`
        @keyframes gradient-animation {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .glass-container {
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
        }
        .input-glass {
          background: rgba(255, 255, 255, 0.4);
          border: none;
          color: #333;
          transition: background 0.3s ease;
        }
        .input-glass:focus {
          background: rgba(255, 255, 255, 0.6);
          box-shadow: 0 0 0 2px #fff;
        }
        `}
      </style>
      
      <div className="w-full max-w-lg p-8 transform transition-all duration-500 hover:scale-105 glass-container">
        
        <h1 className="text-3xl font-extrabold text-center text-gray-800 mb-6 font-['Poppins']">
          🔒 Password Wizard
        </h1>
        
        {/* Password display */}
        <div className="flex rounded-xl overflow-hidden mb-8 shadow-lg">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-4 px-5 text-lg font-mono placeholder-gray-600 input-glass"
            placeholder="Your magic password appears here"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="bg-purple-500 hover:bg-purple-600 active:scale-95 transition-all duration-200 px-6 py-4 text-white font-medium flex items-center gap-2 relative overflow-hidden"
          >
            {copied ? (
              <>
                <FaCheck />
                Copied
              </>
            ) : (
              <>
                <FaCopy />
                Copy
              </>
            )}
          </button>
        </div>

        {/* Options */}
        <div className="space-y-6 text-base text-gray-800">
          {/* Length */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between">
            <label className="font-semibold mb-2 sm:mb-0">
              Length: <span className="text-purple-600 font-bold">{length}</span>
            </label>
            <input 
              type="range"
              min={6}
              max={100}
              value={length}
              className="cursor-pointer accent-purple-500 w-full sm:w-2/3 mt-2 sm:mt-0"
              onChange={(e) => {setLength(e.target.value)}}
            />
          </div>

          <hr className="border-t-2 border-gray-400" />

          {/* Numbers */}
          <div className="flex items-center gap-x-3">
            <input
              type="checkbox"
              checked={numberAllowed}
              id="numberInput"
              className="accent-purple-500 w-5 h-5 rounded-md focus:ring-2 focus:ring-purple-500 transition-all duration-200"
              onChange={() => { setNumberAllowed((prev) => !prev); }}
            />
            <label htmlFor="numberInput" className="font-medium cursor-pointer">Include Numbers</label>
          </div>

          {/* Characters */}
          <div className="flex items-center gap-x-3">
            <input
              type="checkbox"
              checked={charAllowed}
              id="characterInput"
              className="accent-purple-500 w-5 h-5 rounded-md focus:ring-2 focus:ring-purple-500 transition-all duration-200"
              onChange={() => { setCharAllowed((prev) => !prev) }}
            />
            <label htmlFor="characterInput" className="font-medium cursor-pointer">Include Symbols</label>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

// import { useState, useCallback, useEffect, useRef } from 'react'



// function App() {
//   const [length, setLength] = useState(8)
//   const [numberAllowed, setNumberAllowed] = useState(false);
//   const [charAllowed, setCharAllowed] = useState(false)
//   const [password, setPassword] = useState("")

//   //useRef hook
//   const passwordRef = useRef(null)

//   const passwordGenerator = useCallback(() => {
//     let pass = ""
//     let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
//     if (numberAllowed) str += "0123456789"
//     if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

//     for (let i = 1; i <= length; i++) {
//       let char = Math.floor(Math.random() * str.length + 1)
//       pass += str.charAt(char)
      
//     }

//     setPassword(pass)


//   }, [length, numberAllowed, charAllowed, setPassword])

//   const copyPasswordToClipboard = useCallback(() => {
//     passwordRef.current?.select();
//     passwordRef.current?.setSelectionRange(0, 999);
//     window.navigator.clipboard.writeText(password)
//   }, [password])

//   useEffect(() => {
//     passwordGenerator()
//   }, [length, numberAllowed, charAllowed, passwordGenerator])
//   return (
    
//     <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-500">
//       <h1 className='text-white text-center my-3'>Password generator</h1>
//     <div className="flex shadow rounded-lg overflow-hidden mb-4">
//         <input
//             type="text"
//             value={password}
//             className="outline-none w-full py-1 px-3"
//             placeholder="Password"
//             readOnly
//             ref={passwordRef}
//         />
//         <button
//         onClick={copyPasswordToClipboard}
//         className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
//         >copy</button>
        
//     </div>
//     <div className='flex text-sm gap-x-2'>
//       <div className='flex items-center gap-x-1'>
//         <input 
//         type="range"
//         min={6}
//         max={100}
//         value={length}
//          className='cursor-pointer'
//          onChange={(e) => {setLength(e.target.value)}}
//           />
//           <label>Length: {length}</label>
//       </div>
//       <div className="flex items-center gap-x-1">
//       <input
//           type="checkbox"
//           defaultChecked={numberAllowed}
//           id="numberInput"
//           onChange={() => {
//               setNumberAllowed((prev) => !prev);
//           }}
//       />
//       <label htmlFor="numberInput">Numbers</label>
//       </div>
//       <div className="flex items-center gap-x-1">
//           <input
//               type="checkbox"
//               defaultChecked={charAllowed}
//               id="characterInput"
//               onChange={() => {
//                   setCharAllowed((prev) => !prev )
//               }}
//           />
//           <label htmlFor="characterInput">Characters</label>
//       </div>
//     </div>
// </div>
    
//   )
// }

// export default App