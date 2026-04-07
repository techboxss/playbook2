export const templates = [
  {
    id: 'T-001',
    name: 'Force Majeure',
    description: 'Excuses performance when extraordinary events prevent a party from fulfilling obligations',
    category: 'Commercial',
    versions: 3,
    currentVersion: 'Version 1',
    clauseLanguage: {
      title: 'Section',
      content: 'Lorem ipsum sedalorr stgneliam cotoate: anyallite fugdats ccesser orgpeit deced. ate or amccgrare dlite, neum erae deyedmestc notorutctous. Sqpanolly domun userda, maltihunde eliememlital; cuman iest'
    },
    negotiationTips: 'Consider adjusting the definition of Force Majeure to include specific events relevant to the contract.',
    jurisdictionNotes: 'Understand how local laws view Force Majeure clauses and any specific limitations or requirements applicable within the jurisdiction.',
    relatedClauses: [
      { id: 'RC-001', name: 'Impossibility' },
      { id: 'RC-002', name: 'Liquidated Damages' }
    ]
  },
  {
    id: 'T-002',
    name: 'Indemnification',
    description: 'Allocation of risk between parties',
    category: 'Commercial',
    versions: 3,
    currentVersion: 'Version 2',
    clauseLanguage: {
      title: 'Indemnity',
      content: 'The Seller shall indemnify and hold harmless the Buyer against all claims, damages, losses, and expenses arising out of or resulting from the performance of the work.'
    },
    negotiationTips: 'Ensure the scope of indemnity is mutually beneficial and limited to direct losses.',
    jurisdictionNotes: 'Some jurisdictions have strict rules against broad indemnities in consumer contracts.',
    relatedClauses: [
      { id: 'RC-003', name: 'Limitation of Liability' }
    ]
  },
  {
    id: 'T-003',
    name: 'Liquidated Damages',
    description: 'One party agrees to compensate the other for specified losses, damages, or liabilities',
    category: 'Commercial',
    versions: 2,
    currentVersion: 'Version 1',
    clauseLanguage: {
      title: 'Liquidated Damages',
      content: 'In the event of delay, the Contractor shall pay to the Owner the sum of $1,000 per day as liquidated damages.'
    },
    negotiationTips: 'The amount must be a genuine pre-estimate of loss to be enforceable.',
    jurisdictionNotes: 'Courts may strike down "penalty" clauses that are excessive.',
    relatedClauses: [
      { id: 'RC-004', name: 'Termination Rights' }
    ]
  },
  {
    id: 'T-004',
    name: 'Set-Off',
    description: 'Right to offset amounts owed against counterclaims or cross-obligations',
    category: 'Commercial',
    versions: 1,
    currentVersion: 'Version 1',
    clauseLanguage: {
      title: 'Set-Off Right',
      content: 'A party may set off any amount due and payable by it to the other party against any amount due and payable to it by the other party.'
    },
    negotiationTips: 'Consider whether to allow set-off across different agreements.',
    jurisdictionNotes: 'Insolvency laws may affect the enforceability of set-off rights.',
    relatedClauses: []
  },
  {
    id: 'T-005',
    name: 'Limitation of Liability',
    description: 'Obligations to protect and not disclose confidential information',
    category: 'Commercial',
    versions: 4,
    currentVersion: 'Version 3',
    clauseLanguage: {
      title: 'Liability Limit',
      content: 'Neither party shall be liable for any indirect, incidental, special, or consequential damages.'
    },
    negotiationTips: 'Exclude gross negligence and willful misconduct from the limitation.',
    jurisdictionNotes: 'Enforceability varies significantly between B2B and B2C contracts.',
    relatedClauses: [
      { id: 'RC-002', name: 'Indemnification' }
    ]
  },
  {
    id: 'T-006',
    name: 'Termination Rights',
    description: 'Obligations and procedures for ending the contract before natural expiration',
    category: 'Commercial',
    versions: 2,
    currentVersion: 'Version 1',
    clauseLanguage: {
      title: 'Termination for Cause',
      content: 'Either party may terminate this Agreement immediately upon written notice if the other party commits a material breach.'
    },
    negotiationTips: 'Define "material breach" clearly to avoid disputes.',
    jurisdictionNotes: 'Statuory notice periods may override contractual terms.',
    relatedClauses: []
  }
];

export const categories = ['All', 'Commercial', 'IP & Technology', 'Employment', 'Real Estate', 'General'];
