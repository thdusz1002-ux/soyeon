import { useState, useMemo } from 'react'
import './App.css'
import { calculateAnnualLeave } from './utils/calculator'

function App() {
  const [joinDate, setJoinDate] = useState<string>('')
  const today = useMemo(() => new Date(), [])

  const results = useMemo(() => {
    if (!joinDate) return null;
    return calculateAnnualLeave(new Date(joinDate), today);
  }, [joinDate, today]);

  const todayString = today.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="container">
      <h1>연차 계산기</h1>
      
      <div className="input-group">
        <label htmlFor="join-date">입사일을 선택해주세요</label>
        <input 
          type="date" 
          id="join-date"
          value={joinDate}
          onChange={(e) => setJoinDate(e.target.value)}
        />
      </div>

      <div className="result-section">
        <div className="service-info">
          <p>기준일: {todayString}</p>
          {results && (
            <p style={{ marginTop: '10px', fontWeight: 'bold' }}>
              근속 기간: {results.years > 0 && `${results.years}년 `}{results.months}개월
              <span style={{ fontSize: '0.85rem', color: '#888', fontWeight: 'normal', marginLeft: '5px' }}>
                (총 {results.days}일)
              </span>
            </p>
          )}
        </div>

        {results ? (
          <div className="leave-count">
            <div className="label">발생 연차 개수</div>
            <div className="number">{results.leaveDays}</div>
            <div className="unit">일</div>
          </div>
        ) : (
          <div className="leave-count" style={{ background: '#f9f9f9' }}>
            <p style={{ color: '#aaa', fontSize: '0.9rem' }}>입사일을 선택하면<br/>결과가 표시됩니다.</p>
          </div>
        )}
      </div>

      <p className="info-text">
        * 본 계산기는 한국 근로기준법(입사일 기준)을 바탕으로 한 기본 연차 계산 결과이며, 회사의 규정에 따라 차이가 있을 수 있습니다.
      </p>
    </div>
  )
}

export default App
