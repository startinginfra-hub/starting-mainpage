import { extractSalaryDigits } from "@/lib/intro/hiring-cost-calculator"

/** 연봉 구간과 관계없이 적용되는 단일 요율 */
export const ALLIANCE_FEE_RATE = 0.14
export const ALLIANCE_MAX_SALARY_MANWON = 100000
export const ALLIANCE_DEFAULT_SALARY_MANWON = 5000

export type AllianceFeeResult =
  | { eligible: false; salaryManwon: number }
  | { eligible: true; salaryManwon: number; rate: number; feeManwon: number }

export function calculateAllianceFee(salaryManwon: number): AllianceFeeResult {
  if (!Number.isFinite(salaryManwon) || salaryManwon <= 0) {
    return { eligible: false, salaryManwon }
  }
  return {
    eligible: true,
    salaryManwon,
    rate: ALLIANCE_FEE_RATE,
    feeManwon: Math.floor(salaryManwon * ALLIANCE_FEE_RATE),
  }
}

export function normalizeAllianceSalaryInput(raw: string): string {
  const digits = extractSalaryDigits(raw).slice(0, String(ALLIANCE_MAX_SALARY_MANWON).length)
  if (!digits) return ""
  const parsed = Number.parseInt(digits, 10)
  if (!Number.isFinite(parsed) || parsed <= 0) return ""
  return Math.min(ALLIANCE_MAX_SALARY_MANWON, parsed).toLocaleString("ko-KR")
}

export function parseAllianceSalaryInput(raw: string): number {
  const digits = extractSalaryDigits(raw)
  if (!digits) return 0
  const parsed = Number.parseInt(digits, 10)
  if (!Number.isFinite(parsed) || parsed <= 0) return 0
  return Math.min(ALLIANCE_MAX_SALARY_MANWON, parsed)
}

export function formatRatePercent(rate: number): string {
  return `${Math.round(rate * 100)}%`
}
