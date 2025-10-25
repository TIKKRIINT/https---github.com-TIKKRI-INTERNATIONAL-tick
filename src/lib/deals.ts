export type Deal = {
    id: string;
    dealName: string;
    amount: number;
    stage: 'Qualification' | 'Negotiation/Review' | 'Needs Analysis' | 'Identify Decision Makers' | 'Value Proposition' | 'Proposal/Price Quote';
    closingDate: string;
    accountName: string;
    date?: string;
  };
  
  export const deals: Deal[] = [
    { id: '1', dealName: 'Sigma Corporation', amount: 340000, stage: 'Qualification', closingDate: '05/31/2024', accountName: 'Sigma Corporation' },
    { id: '2', dealName: 'Scriptorium - New York', amount: 540000, stage: 'Qualification', closingDate: '04/18/2024', accountName: 'Scriptorium' },
    { id: '3', dealName: 'Commercial Press - Miami', amount: 500000, stage: 'Qualification', closingDate: '04/26/2024', accountName: 'Commercial Press' },
    { id: '4', dealName: 'Maithili Inc', amount: 120000, stage: 'Negotiation/Review', closingDate: '03/17/2024', accountName: 'Maithili Inc' },
    { id: '5', dealName: 'King - Mariner', amount: 230000, stage: 'Needs Analysis', closingDate: '03/17/2024', accountName: 'King' },
    { id: '6', dealName: 'King', amount: 600000, stage: 'Identify Decision Makers', closingDate: '03/17/2024', accountName: 'King' },
    { id: '7', dealName: 'Truhlar And Truhlar Attys', amount: 450000, stage: 'Identify Decision Makers', closingDate: '03/17/2024', accountName: 'Truhlar And Truhlar', date: 'JUN 29' },
    { id: '8', dealName: 'Commercial Press', amount: 450000, stage: 'Value Proposition', closingDate: '03/17/2024', accountName: 'Commercial Press', date: 'APR 9' },
    { id: '9', dealName: 'Morlong Associates', amount: 350000, stage: 'Value Proposition', closingDate: '03/17/2024', accountName: 'Morlong Associates', date: 'MAY 18' },
    { id: '10', dealName: 'Chapman', amount: 700000, stage: 'Proposal/Price Quote', closingDate: '03/17/2024', accountName: 'Chapman', date: 'JUN 4' },
    { id: '11', dealName: 'Printing Dimensions', amount: 250000, stage: 'Value Proposition', closingDate: '03/17/2024', accountName: 'Printing Dimensions', date: 'JUN 7' },
    { id: '12', dealName: 'Feltz Printing Service', amount: 450000, stage: 'Identify Decision Makers', closingDate: '03/17/2024', accountName: 'Feltz Printing Service', date: 'JUN 30' },
    { id: '13', dealName: 'Chemel', amount: 700000, stage: 'Needs Analysis', closingDate: '03/17/2024', accountName: 'Chemel' },
    { id: '14', dealName: 'Chanay', amount: 550000, stage: 'Identify Decision Makers', closingDate: '03/17/2024', accountName: 'Chanay' },
    { id: '15', dealName: 'Benton', amount: 2500000, stage: 'Qualification', closingDate: '03/17/2024', accountName: 'Benton', date: 'MAY 26' },
  ];
  