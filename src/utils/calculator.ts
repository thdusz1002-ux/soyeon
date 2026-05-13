/**
 * 한국 근로기준법(입사일 기준)에 따른 연차 계산 함수
 * @param joinDate 입사일
 * @param targetDate 기준일 (보통 오늘)
 */
export function calculateAnnualLeave(joinDate: Date, targetDate: Date) {
  const start = new Date(joinDate.getFullYear(), joinDate.getMonth(), joinDate.getDate());
  const end = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());

  if (end < start) {
    return {
      years: 0,
      months: 0,
      days: 0,
      leaveDays: 0,
    };
  }

  // 총 개월 수 계산
  let totalMonths = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  if (end.getDate() < start.getDate()) {
    totalMonths--;
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const days = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

  let leaveDays = 0;

  if (years < 1) {
    // 1년 미만: 1개월 개근 시 1일 발생 (최대 11일)
    leaveDays = Math.max(0, totalMonths);
    if (leaveDays > 11) leaveDays = 11;
  } else {
    // 1년 이상: 15일 발생 + 2년마다 1일 가산 (최대 25일)
    const additionalDays = Math.floor((years - 1) / 2);
    leaveDays = 15 + additionalDays;
    if (leaveDays > 25) leaveDays = 25;
  }

  return {
    years,
    months,
    days,
    leaveDays,
  };
}
