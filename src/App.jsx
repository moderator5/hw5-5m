import React from 'react'
import { Button } from './components/button/Button'
import { Input } from './components/input/Input'

const numArr = [1, 2, 3, 4, 5]

function App() {
  const ref = React.useRef(null)
  const handleClick = () => {
    if (ref.current) {
      ref.current.focus()
    }
  }

  const [n, setN] = React.useState(1);

  const factorial = React.useMemo(() => {
    const calcFactorial = (num) => {
      if (num <= 1) return 1
      return num * calcFactorial(num - 1)
    }
    return calcFactorial(n)
  }, [n])

  const onSelect = React.useCallback((num) => {
    console.log(num)
  }, [])

  const NumberItem = ({ num, onSelect }) => {
    return <li onClick={() => onSelect(num)}>{num}</li>
  };

  return (
    <div>
      <h2>Задание 1 — useRef</h2>
      <Input inputValue={ref} />
      <Button onClick={handleClick}>Фокус</Button>

      <h2>Задание 2 — useMemo</h2>
      <input
        type="number"
        value={n}
        onChange={(e) => setN(+e.target.value)}
      />
      <p>Факториал: {factorial}</p>

      <h2>Задание 3 — useCallback</h2>
      <ul>
        {numArr.map((num) => (
          <NumberItem key={num} num={num} onSelect={onSelect} />
        ))}
      </ul>
    </div>
  )
}

export default App