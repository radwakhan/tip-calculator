import { useState } from 'react'
import './styles/app.css'
import { calculateTotals } from './utils/calculations'
// 1. Make sure to import your validation functions (adjust path if needed)
import { validateBill, validatePeople, validateTip } from './utils/validation'

function App() {
  const [bill, setBill] = useState('')
  const [people, setPeople] = useState('1')
  const [tip, setTip] = useState(15)
  const [customTip, setCustomTip] = useState('')
  
  // 2. FIX: Define the missing errors state
  const [errors, setErrors] = useState({})

  // Safely check for errors now that state exists
  const hasErrors =
    errors.bill ||
    errors.people ||
    errors.tip

  const results =
    hasErrors ||
    !bill ||
    !people
      ? null
      : calculateTotals(bill, tip, people)

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">Tip Calculator</h1>

        <div className="calculator">
          <div className="input-section">

            {/* Bill Field */}
            <div className="field">
              <label>Bill Amount (₹)</label>
              <input
                type="number"
                placeholder="Enter bill amount"
                value={bill}
                onChange={(e) => {
                  const val = e.target.value
                  setBill(val)
                  // 3. Run validation on change
                  setErrors(prev => ({ ...prev, bill: validateBill(val) }))
                }}
              />
              {errors.bill && <span className="error-text">{errors.bill}</span>}
            </div>

            {/* Tip Field */}
            <div className="field">
              <label>Select Tip %</label>
              <div className="tip-buttons">
                <button
                  className={tip === 10 && !customTip ? 'active-tip' : ''}
                  onClick={() => {
                    setTip(10)
                    setCustomTip('')
                    setErrors(prev => ({ ...prev, tip: '' })) // Clear tip errors on preset click
                  }}
                >
                  10%
                </button>
                <button
                  className={tip === 15 && !customTip ? 'active-tip' : ''}
                  onClick={() => {
                    setTip(15)
                    setCustomTip('')
                    setErrors(prev => ({ ...prev, tip: '' }))
                  }}
                >
                  15%
                </button>
                <button
                  className={tip === 20 && !customTip ? 'active-tip' : ''}
                  onClick={() => {
                    setTip(20)
                    setCustomTip('')
                    setErrors(prev => ({ ...prev, tip: '' }))
                  }}
                >
                  20%
                </button>
                <button
                  className={tip === 25 && !customTip ? 'active-tip' : ''}
                  onClick={() => {
                    setTip(25)
                    setCustomTip('')
                    setErrors(prev => ({ ...prev, tip: '' }))
                  }}
                >
                  25%
                </button>
              </div>

              <input
                type="number"
                placeholder="Custom tip %"
                value={customTip}
                onChange={(e) => {
                  const val = e.target.value
                  setCustomTip(val)
                  setTip(Number(val))
                  // Run validation on custom tip change
                  setErrors(prev => ({ ...prev, tip: validateTip(val) }))
                }}
              />
              {errors.tip && <span className="error-text">{errors.tip}</span>}
            </div>

            {/* People Field */}
            <div className="field">
              <label>Number of People</label>
              <input
                type="number"
                value={people}
                onChange={(e) => {
                  const val = e.target.value
                  setPeople(val)
                  // Run validation on change
                  setErrors(prev => ({ ...prev, people: validatePeople(val) }))
                }}
              />
              {errors.people && <span className="error-text">{errors.people}</span>}
            </div>

            <button
              className="reset-btn"
              onClick={() => {
                setBill('')
                setPeople('1')
                setTip(15)
                setCustomTip('')
                setErrors({}) // Works perfectly now
              }}
            >
              Reset
            </button>
          </div>

          {/* Summary Section */}
          <div className="summary-section">
            <div className="summary-card">
              <h3>Tip Amount</h3>
              <p>{results ? `₹${results.tipAmount.toFixed(2)}` : '--'}</p>
            </div>

            <div className="summary-card">
              <h3>Grand Total</h3>
              <p>{results ? `₹${results.grandTotal.toFixed(2)}` : '--'}</p>
            </div>

            <div className="summary-card total">
              <h3>Per Person</h3>
              <p>{results ? `₹${results.perPerson.toFixed(2)}` : '--'}</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default App