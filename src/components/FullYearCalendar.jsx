import React, { useState } from 'react'
import moment from 'moment'
import { YEAR_HOLIDAYS_AND_PANCHANGA } from '../data/holidays'
import '../index.css'

// Create a map of custom CSS classes for the component
const CUSTOM_CLASSES = YEAR_HOLIDAYS_AND_PANCHANGA.reduce((acc, event) => {
  acc[event.date] = [event.class]
  return acc
}, {})

// Custom Day Renderer Function
const getCustomDayContent = (date) => {
  const dateStr = date.format('YYYY-MM-DD')
  const event = YEAR_HOLIDAYS_AND_PANCHANGA.find(e => e.date === dateStr)

  if (event) {
    return (
      <div className="day-content-bpc">
        <span className="tithi-label" title={event.tithi || event.nakshatra}>
          {event.tithi || event.nakshatra || ''}
        </span>
        <span className="holiday-label" title={event.tooltip}>
          {event.holiday.slice(0, 8)}
        </span>
      </div>
    )
  }

  return null
}

const FullYearCalendar = () => {
  const today = moment()
  const [currentMonth, setCurrentMonth] = useState(today.month()) // 0-11
  const [year] = useState(today.year()+1)

  const monthName = (m) => moment([year, m, 1]).format('MMMM')

  const daysInMonth = (m) => moment([year, m, 1]).daysInMonth()

  const goPrev = () => setCurrentMonth((c) => (c === 0 ? 11 : c - 1))
  const goNext = () => setCurrentMonth((c) => (c === 11 ? 0 : c + 1))

  // Build a 7x6 grid (rows = weekdays Sunday..Saturday, cols = 6 week-columns)
  const weekdayNames = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
  const firstWeekday = moment([year, currentMonth, 1]).weekday() // 0=Sun
  const totalDays = daysInMonth(currentMonth)

  // cellDate: for week column w (0..5) and weekday r (0..6): dayNum = w*7 + r - firstWeekday + 1
  const renderTable = () => {
    const rows = []
    for (let r = 0; r < 7; r++) {
      const cells = []
      // first cell: weekday name
      cells.push(
        <td key={`label-${r}`} className={`weekday-label`}>{weekdayNames[r]}</td>
      )

      for (let w = 0; w < 5; w++) {
        const dayNum = w * 7 + r - firstWeekday + 1
        let content = null
        let cellClass = ''
        if (dayNum >= 1 && dayNum <= totalDays) {
          const date = moment([year, currentMonth, dayNum])
          const dateStr = date.format('YYYY-MM-DD')
          const event = YEAR_HOLIDAYS_AND_PANCHANGA.find((e) => e.date === dateStr)
          cellClass = event ? event.class : ''
          content = (
            <div className="cell-content">
              <div className="cell-date">{dayNum}</div>
              {event?
              <div className="cell-annot">{event ? event.holiday : ''}</div>:""
              }
            </div>
          )
        }

        cells.push(
          <td key={`c-${r}-${w}`} className={`month-cell ${cellClass}`}>
            {content}
          </td>
        )
      }

      rows.push(<tr key={`row-${r}`} className={`${weekdayNames[r]}`}>{cells}</tr>)
    }

    return (
      <table className="month-table">
        <tbody>{rows}</tbody>
      </table>
    )
  }

  return (
    <div className="bangalore-press-calendar-container">
      <div className="month-nav">
        <button onClick={goPrev} className="nav-btn">◀</button>
        <div className="month-title">{monthName(currentMonth)} {year}</div>
        <button onClick={goNext} className="nav-btn"> ▶</button>
      </div>

      <div className="month-grid-wrapper">{renderTable()}</div>
    </div>
  )
}

export default FullYearCalendar
