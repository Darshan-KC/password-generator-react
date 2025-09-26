import { useEffect, useRef, useState, useCallback } from 'react';

function App() {

  const [length, setLength] = useState(8);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [copied, setCopied] = useState(false);
  const [password, setPassword] = useState('');

  // useRef hook
  const passRef = useRef(null);

  const passwordGenerator = useCallback(() => {   // For caching and optimizing
    let pass = '';
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

    str += includeNumbers ? "01234567890" : '';
    str += includeSymbols ? "~!@#$%^&*()_-+=" : '';

    for (let index = 0; index < length; index++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);

    }

    setPassword(pass);
    setCopied(false);
  }, [length, includeNumbers, includeSymbols, setPassword])

  useEffect(()=>{   // For running
    passwordGenerator(); 
  }, [length, includeNumbers, includeSymbols, passwordGenerator]);

  const copyToClipboard = useCallback(()=> {
    passRef.current?.select();
    // passRef.current?.setSelectionRange(0,30);
    window.navigator.clipboard.writeText(password);
    setCopied(true);
  },[password])

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-900 p-6">
        <div className="w-full max-w-md mx-auto shadow-lg rounded-2xl px-6 py-5 bg-gray-800 text-orange-400 border border-gray-700">
          <h3 className="text-white text-2xl font-semibold mb-3">Password Generator</h3>


          {/* input + copy */}
          <div className="flex gap-3 mb-4">
            <input
              type="text"
              ref={passRef}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-label="Generated password"
              className="flex-1 bg-white text-gray-900 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 transition"
            />


            <button
              onClick={copyToClipboard}
              disabled={!password}
              className="px-3 py-2 rounded-md bg-orange-500 text-white font-medium hover:bg-orange-600 transition disabled:opacity-50"
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>


          {/* controls */}
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label htmlFor="length" className="block text-sm text-gray-300 mb-1">
                Length: <span className="font-semibold text-white">{length}</span>
              </label>
              <input
                id="length"
                type="range"
                min={4}
                max={32}
                value={length}
                onChange={(e) => setLength(Number(e.target.value))}
                className="w-full h-2 appearance-none rounded-lg bg-gray-700 accent-orange-500"
              />
            </div>


            <div className="flex gap-4 items-center">
              <label className="flex items-center gap-2 text-sm text-gray-300">
                <input
                  id="numbers"
                  type="checkbox"
                  checked={includeNumbers}
                  onChange={(e) => setIncludeNumbers(e.target.checked)}
                  className="h-4 w-4 accent-orange-500 rounded-sm"
                />
                <span>Numbers</span>
              </label>


              <label className="flex items-center gap-2 text-sm text-gray-300">
                <input
                  id="symbols"
                  type="checkbox"
                  checked={includeSymbols}
                  onChange={(e) => setIncludeSymbols(e.target.checked)}
                  className="h-4 w-4 accent-orange-500 rounded-sm"
                />
                <span>Special Characters</span>
              </label>


              <button
                // onClick={generatePassword}
                className="ml-auto px-3 py-2 rounded-md bg-green-500 text-white hover:bg-green-600 transition"
              >
                Generate
              </button>
            </div>
          </div>


          <p className="mt-4 text-xs text-gray-400">
            Tip: click <span className="font-medium text-white">Generate</span> to create a strong password, then press <span className="font-medium text-white">Copy</span>.
          </p>
        </div>
      </div>

    </>
  )
}

export default App
