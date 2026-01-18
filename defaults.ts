
import { FinanceData, CommitteeMember } from './types';

const prePaidMonths = [0, 1, 2, 3, 4, 5, 6, 7];

const generateInitialMembers = (): CommitteeMember[] => {
  const memberNames = [
    "Hashir Khan",
    "Sameen",
    "Aftab",
    "Zubair",
    "Zahid",
    "Farhan Ahmed",
    "Muhammad Naeem",
    "Sameen",
    "Umair",
    "Shahab",
    "Basharat ICT Police",
    "Amir Naeem",
    "Sikandar",
    "Rehman Ullah"
  ];

  const members: CommitteeMember[] = [
    { id: 'self', name: 'Hanif Ahsan', isSelf: true, monthsPaid: [...prePaidMonths] }
  ];
  
  memberNames.forEach((name, index) => {
    members.push({
      id: `member-${index + 1}`,
      name: name,
      monthsPaid: [...prePaidMonths]
    });
  });

  return members;
};

export const INITIAL_DATA: FinanceData = {
  transactions: [],
  loans: [],
  investments: [],
  profits: [],
  businessOrders: [],
  committee: {
    members: generateInitialMembers(),
    disbursements: [],
    monthlyAmount: 20000,
    totalSlots: 15,
    startMonth: 4, 
    startYear: 2025
  },
  accounts: {
    meezan: 0, faysal: 0, elevate: 0, easypaisa: 0, jazzcash: 0, sadapay: 0, nayapay: 0, pocket: 0, saving: 0
  },
  settings: {
    currentMonth: new Date().getMonth(),
    currentYear: new Date().getFullYear(),
    initialSetup: false,
    showAmounts: true,
    baseCurrency: 'PKR',
    usdExchangeRate: 280
  }
};
