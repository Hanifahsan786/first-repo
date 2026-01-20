
import { FinanceData, CommitteeMember, CommitteeDisbursement } from './types';

/**
 * LIFECYCLE MAPPING starting from May 2025:
 * Index 0: May 2025 (Settled)
 * Index 1: Jun 2025 (Settled)
 * Index 2: Jul 2025 (Settled)
 * Index 3: Aug 2025 (Settled)
 * Index 4: Sep 2025 (Settled)
 * Index 5: Oct 2025 (Settled)
 * Index 6: Nov 2025 (Settled)
 * Index 7: Dec 2025 (Settled)
 * Index 8: Jan 2026 (Settled)
 * Index 9: Feb 2026 (ACTIVE)
 */
const COMPLETED_INDICES = [0, 1, 2, 3, 4, 5, 6, 7, 8];

const generateInitialMembers = (): CommitteeMember[] => {
  const memberNames = [
    "Hashir Khan",
    "Sameen",
    "Aftab",
    "Zubair",
    "Zahid",
    "Farhan Ahmed",
    "Muhammad Naeem",
    "Sameen (2)",
    "Umair",
    "Shahab",
    "Basharat ICT Police",
    "Amir Naeem",
    "Sikandar",
    "Rehman Ullah"
  ];

  const members: CommitteeMember[] = [
    { id: 'self', name: 'Hanif Ahsan', isSelf: true, monthsPaid: [...COMPLETED_INDICES] }
  ];
  
  memberNames.forEach((name, index) => {
    members.push({
      id: `member-${index + 1}`,
      name: name,
      monthsPaid: [...COMPLETED_INDICES]
    });
  });

  return members;
};

const generatePastDisbursements = (members: CommitteeMember[]): CommitteeDisbursement[] => {
    const list: CommitteeDisbursement[] = [];
    const dates = [
        '2025-05-20', '2025-06-20', '2025-07-20', '2025-08-20', 
        '2025-09-20', '2025-10-20', '2025-11-20', '2025-12-20', '2026-01-20'
    ];
    
    // We create exactly 9 past disbursement records to match the May'25 - Jan'26 completion
    for(let i = 0; i < 9; i++) {
        list.push({
            id: `hist-settlement-index-${i}`,
            memberId: members[i % members.length].id,
            monthIndex: i,
            amount: 300000,
            account: 'meezan',
            date: dates[i],
            description: `Historical Settlement (Month Index ${i})`
        });
    }
    return list;
};

const initialMembers = generateInitialMembers();

export const INITIAL_DATA: FinanceData = {
  transactions: [],
  loans: [],
  investments: [],
  profits: [],
  businessOrders: [],
  committee: {
    members: initialMembers,
    disbursements: generatePastDisbursements(initialMembers),
    monthlyAmount: 20000,
    totalSlots: 15,
    startMonth: 4, // 4 = May
    startYear: 2025
  },
  accounts: {
    meezan: 500000, faysal: 0, elevate: 0, easypaisa: 0, jazzcash: 0, sadapay: 0, nayapay: 0, pocket: 0, saving: 0
  },
  settings: {
    currentMonth: new Date().getMonth(),
    currentYear: new Date().getFullYear(),
    initialSetup: true,
    showAmounts: true,
    baseCurrency: 'PKR',
    usdExchangeRate: 280
  }
};
