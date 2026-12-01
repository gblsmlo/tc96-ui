import { erpDataset } from '../../../data/finance/fixtures/erp.ts'
import { fintechDataset } from '../../../data/finance/fixtures/fintech.ts'
import { lawtechDataset } from '../../../data/finance/fixtures/lawtech.ts'

export const oneAccountSummary = lawtechDataset.statementSummary
export const allAccountsSummary = lawtechDataset.statementAggregate

export const erpSummary = erpDataset.statementSummary
export const fintechAggregate = fintechDataset.statementAggregate
export const lawtechSummary = lawtechDataset.statementSummary
