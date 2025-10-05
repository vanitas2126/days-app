import { useState, useEffect } from 'react'

const Calculator = () => {
  const [display, setDisplay] = useState('0')
  const [previousValue, setPreviousValue] = useState<number | null>(null)
  const [operation, setOperation] = useState<string | null>(null)
  const [waitingForOperand, setWaitingForOperand] = useState(false)
  const [history, setHistory] = useState<string[]>([])
  const [isAnimating, setIsAnimating] = useState(false)
  const [lastButton, setLastButton] = useState<string | null>(null)

  const inputNumber = (num: string) => {
    if (waitingForOperand) {
      setDisplay(num)
      setWaitingForOperand(false)
    } else {
      setDisplay(display === '0' ? num : display + num)
    }
    setLastButton(num)
    triggerAnimation()
  }

  const inputOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display)

    if (previousValue === null) {
      setPreviousValue(inputValue)
    } else if (operation) {
      const currentValue = previousValue || 0
      const newValue = calculate(currentValue, inputValue, operation)

      setDisplay(String(newValue))
      setPreviousValue(newValue)
    }

    setWaitingForOperand(true)
    setOperation(nextOperation)
    setLastButton(nextOperation)
    triggerAnimation()
  }

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue
      case '-':
        return firstValue - secondValue
      case '×':
        return firstValue * secondValue
      case '÷':
        return secondValue !== 0 ? firstValue / secondValue : 0
      default:
        return secondValue
    }
  }

  const performCalculation = () => {
    const inputValue = parseFloat(display)

    if (previousValue !== null && operation) {
      const newValue = calculate(previousValue, inputValue, operation)
      const calculationString = `${previousValue} ${operation} ${inputValue} = ${newValue}`
      setHistory(prev => [calculationString, ...prev.slice(0, 4)])
      setDisplay(String(newValue))
      setPreviousValue(null)
      setOperation(null)
      setWaitingForOperand(true)
    }
    setLastButton('=')
    triggerAnimation()
  }

  const clear = () => {
    setDisplay('0')
    setPreviousValue(null)
    setOperation(null)
    setWaitingForOperand(false)
    setLastButton('C')
    triggerAnimation()
  }

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.')
      setWaitingForOperand(false)
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.')
    }
    setLastButton('.')
    triggerAnimation()
  }

  const triggerAnimation = () => {
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 200)
  }

  const getButtonClass = (buttonType: string, buttonValue: string) => {
    const baseClass = "btn btn-lg glass-hover interactive transition-all duration-200"
    const isActive = lastButton === buttonValue && isAnimating ? 'scale-95' : ''
    
    switch (buttonType) {
      case 'number':
        return `${baseClass} btn-outline hover:btn-primary ${isActive}`
      case 'operator':
        return `${baseClass} btn-primary glass ${isActive}`
      case 'clear':
        return `${baseClass} btn-error glass ${isActive}`
      case 'equals':
        return `${baseClass} btn-success glass pulse-glow ${isActive}`
      default:
        return `${baseClass} btn-outline ${isActive}`
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold gradient-text-green-blue mb-2">
          Advanced Calculator
        </h1>
        <p className="text-white/70">Experience the future of calculation</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Main Calculator */}
        <div className="card-modern w-full max-w-md p-6">
          {/* Display Screen */}
          <div className="mb-6">
            <div className="glass p-4 rounded-2xl">
              <div className="text-right">
                {previousValue !== null && operation && (
                  <div className="text-sm text-white/60 mb-1">
                    {previousValue} {operation}
                  </div>
                )}
                <div className="text-3xl md:text-4xl font-mono text-white font-bold min-h-[3rem] flex items-center justify-end">
                  {display}
                </div>
              </div>
            </div>
          </div>
          
          {/* Button Grid */}
          <div className="grid grid-cols-4 gap-3">
            {/* Row 1 */}
            <button
              className={getButtonClass('clear', 'C')}
              onClick={clear}
            >
              <span className="text-lg font-bold">C</span>
            </button>
            <button
              className={getButtonClass('operator', '÷')}
              onClick={() => inputOperation('÷')}
            >
              <span className="text-xl">÷</span>
            </button>
            <button
              className={getButtonClass('operator', '×')}
              onClick={() => inputOperation('×')}
            >
              <span className="text-xl">×</span>
            </button>
            <button
              className={getButtonClass('operator', '-')}
              onClick={() => inputOperation('-')}
            >
              <span className="text-xl">−</span>
            </button>
            
            {/* Row 2 */}
            <button
              className={getButtonClass('number', '7')}
              onClick={() => inputNumber('7')}
            >
              <span className="text-xl font-semibold">7</span>
            </button>
            <button
              className={getButtonClass('number', '8')}
              onClick={() => inputNumber('8')}
            >
              <span className="text-xl font-semibold">8</span>
            </button>
            <button
              className={getButtonClass('number', '9')}
              onClick={() => inputNumber('9')}
            >
              <span className="text-xl font-semibold">9</span>
            </button>
            <button
              className={`${getButtonClass('operator', '+')} row-span-2`}
              onClick={() => inputOperation('+')}
            >
              <span className="text-xl">+</span>
            </button>
            
            {/* Row 3 */}
            <button
              className={getButtonClass('number', '4')}
              onClick={() => inputNumber('4')}
            >
              <span className="text-xl font-semibold">4</span>
            </button>
            <button
              className={getButtonClass('number', '5')}
              onClick={() => inputNumber('5')}
            >
              <span className="text-xl font-semibold">5</span>
            </button>
            <button
              className={getButtonClass('number', '6')}
              onClick={() => inputNumber('6')}
            >
              <span className="text-xl font-semibold">6</span>
            </button>
            
            {/* Row 4 */}
            <button
              className={getButtonClass('number', '1')}
              onClick={() => inputNumber('1')}
            >
              <span className="text-xl font-semibold">1</span>
            </button>
            <button
              className={getButtonClass('number', '2')}
              onClick={() => inputNumber('2')}
            >
              <span className="text-xl font-semibold">2</span>
            </button>
            <button
              className={getButtonClass('number', '3')}
              onClick={() => inputNumber('3')}
            >
              <span className="text-xl font-semibold">3</span>
            </button>
            <button
              className={`${getButtonClass('equals', '=')} row-span-2`}
              onClick={performCalculation}
            >
              <span className="text-xl font-bold">=</span>
            </button>
            
            {/* Row 5 */}
            <button
              className={`${getButtonClass('number', '0')} col-span-2`}
              onClick={() => inputNumber('0')}
            >
              <span className="text-xl font-semibold">0</span>
            </button>
            <button
              className={getButtonClass('number', '.')}
              onClick={inputDecimal}
            >
              <span className="text-xl font-semibold">.</span>
            </button>
          </div>
        </div>

        {/* History Panel */}
        <div className="card-modern w-full max-w-sm p-6">
          <h3 className="text-xl font-bold gradient-text mb-4 flex items-center">
            <span className="mr-2">📊</span>
            History
          </h3>
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {history.length === 0 ? (
              <div className="text-center text-white/50 py-8">
                <div className="text-4xl mb-2">🧮</div>
                <p>tidak ada history perhitungan</p>
              </div>
            ) : (
              history.map((item, index) => (
                <div
                  key={index}
                  className="glass p-3 rounded-lg text-sm font-mono text-white/80 hover:glass-hover transition-all duration-200"
                >
                  {item}
                </div>
              ))
            )}
          </div>
          {history.length > 0 && (
            <button
              onClick={() => setHistory([])}
              className="btn btn-sm btn-outline glass-hover mt-4 w-full"
            >
              Bersihkan History
            </button>
          )}
        </div>
      </div>

      {/* Features Info */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl">
        <div className="card-modern p-4 text-center">
          <div className="text-2xl mb-2">⚡</div>
          <h4 className="font-bold text-white mb-1">Lightning Fast</h4>
          <p className="text-white/70 text-sm">Instant calculations with real-time feedback</p>
        </div>
        <div className="card-modern p-4 text-center">
          <div className="text-2xl mb-2">🎨</div>
          <h4 className="font-bold text-white mb-1">Beautiful UI</h4>
          <p className="text-white/70 text-sm">Modern glassmorphism design with smooth animations</p>
        </div>
        <div className="card-modern p-4 text-center">
          <div className="text-2xl mb-2">📱</div>
          <h4 className="font-bold text-white mb-1">Responsive</h4>
          <p className="text-white/70 text-sm">Works perfectly on all devices and screen sizes</p>
        </div>
      </div>
    </div>
  )
}

export default Calculator
