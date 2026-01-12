export type Account = {
  number: string;
  ifsc: string;
};

export type Engineer = {
  name: string;
  mobile: string;
};

export type Landlord = {
  name: string;
  mobile: string;
};

export type Atm = {
  id: string;
  siteId: string;
  machineId: string;
  location: string;
  address: string;
  latitude: number;
  longitude: number;
  landlord: Landlord;
  engineers: {
    machine: Engineer;
    link: Engineer;
    ups: Engineer;
  };
  vaultLockType: 'Securam' | 'sng';
};

export type TradeLicense = {
  name: string;
  number: string;
  proprietor: string;
}

export type Franchisee = {
  id: string;
  name: string;
  mobile: string;
  relativeName: string;
  relativeMobile: string;
  payoutAccount: Account;
  settlementAccount: Account;
  atmIds: string[];
  vehicleNumber: string;
  rcBookNumber: string;
  vehicleType: 'two-wheeler' | 'four-wheeler';
  aadharNumber: string;
  panNumber: string;
  tradeLicense: TradeLicense;
  // Document URLs
  franchiseePhotoUrl?: string;
  aadharPhotoUrl?: string;
  panPhotoUrl?: string;
  tradeLicensePhotoUrl?: string;
  vehiclePhotoUrl?: string;
  rcBookPhotoUrl?: string;
  payoutAccountPhotoUrl?: string;
  settlementAccountPhotoUrl?: string;
};

const atms: Atm[] = [
  {
    id: 'atm-001',
    siteId: 'S1-DEL-01',
    machineId: 'MCH-01A',
    location: 'Connaught Place',
    address: 'A-Block, Connaught Place, New Delhi, Delhi 110001',
    latitude: 28.6324,
    longitude: 77.217,
    landlord: { name: 'Rakesh Verma', mobile: '9876543210' },
    engineers: {
      machine: { name: 'Sanjay Gupta', mobile: '9811112222' },
      link: { name: 'Anil Kumar', mobile: '9822223333' },
      ups: { name: 'Vikas Singh', mobile: '9833334444' },
    },
    vaultLockType: 'Securam',
  },
  {
    id: 'atm-002',
    siteId: 'S1-MUM-01',
    machineId: 'MCH-02B',
    location: 'Bandra West',
    address: 'Linking Road, Bandra West, Mumbai, Maharashtra 400050',
    latitude: 19.063,
    longitude: 72.8345,
    landlord: { name: 'Priya Mehta', mobile: '9876543211' },
    engineers: {
      machine: { name: 'Rajesh Shah', mobile: '9711112222' },
      link: { name: 'Manish Patel', mobile: '9722223333' },
      ups: { name: 'Karan Joshi', mobile: '9733334444' },
    },
    vaultLockType: 'sng',
  },
    {
    id: 'atm-003',
    siteId: 'S1-DEL-02',
    machineId: 'MCH-03C',
    location: 'Karol Bagh',
    address: 'Ajmal Khan Road, Karol Bagh, New Delhi, Delhi 110005',
    latitude: 28.651,
    longitude: 77.1933,
    landlord: { name: 'Sunita Agarwal', mobile: '9876543212' },
    engineers: {
      machine: { name: 'Sanjay Gupta', mobile: '9811112222' },
      link: { name: 'Amit Sharma', mobile: '9844445555' },
      ups: { name: 'Vikas Singh', mobile: '9833334444' },
    },
    vaultLockType: 'Securam',
  },
];

let franchisees: Franchisee[] = [
  {
    id: 'fran-01',
    name: 'Amit Kumar',
    mobile: '9999998888',
    relativeName: 'Sunil Kumar',
    relativeMobile: '9999997777',
    payoutAccount: { number: '12345678901', ifsc: 'HDFC000123' },
    settlementAccount: { number: '09876543210', ifsc: 'ICIC000456' },
    atmIds: ['atm-001', 'atm-003'],
    vehicleNumber: 'DL01AB1234',
    rcBookNumber: 'RC123456789',
    vehicleType: 'four-wheeler',
    aadharNumber: '1234 5678 9012',
    panNumber: 'ABCDE1234F',
    tradeLicense: {
      name: 'Amit Enterprises',
      number: 'TLN123456',
      proprietor: 'Amit Kumar'
    },
    franchiseePhotoUrl: 'https://picsum.photos/seed/amit/200/200'
  },
  {
    id: 'fran-02',
    name: 'Deepika Sharma',
    mobile: '8888889999',
    relativeName: 'Raj Sharma',
    relativeMobile: '8888887777',
    payoutAccount: { number: '11223344556', ifsc: 'SBIN000789' },
    settlementAccount: { number: '66778899001', ifsc: 'AXIS000112' },
    atmIds: ['atm-002'],
    vehicleNumber: 'MH02CD5678',
    rcBookNumber: 'RC987654321',
    vehicleType: 'two-wheeler',
    aadharNumber: '9876 5432 1098',
    panNumber: 'FGHIJ5678K',
    tradeLicense: {
      name: 'Sharma ATM Services',
      number: 'TLN654321',
      proprietor: 'Deepika Sharma'
    },
    franchiseePhotoUrl: 'https://picsum.photos/seed/deepika/200/200'
  },
];

export const getFranchisees = async (): Promise<Franchisee[]> => {
  return franchisees;
};

export const getFranchiseeById = async (id: string): Promise<Franchisee | undefined> => {
  return franchisees.find((f) => f.id === id);
};

export const addFranchiseeWithAtm = async (franchiseeData: Omit<Franchisee, 'id' | 'atmIds'>, atmData: Omit<Atm, 'id'>): Promise<Franchisee> => {
    // Create new ATM
    const newAtmId = `atm-${String(atms.length + 1).padStart(3, '0')}`;
    const newAtm: Atm = { ...atmData, id: newAtmId };
    atms.push(newAtm);

    // Create new franchisee
    const newFranchiseeId = `fran-${String(franchisees.length + 1).padStart(2, '0')}`;
    const newFranchisee: Franchisee = {
        ...franchiseeData,
        id: newFranchiseeId,
        atmIds: [newAtmId],
    };
    franchisees.push(newFranchisee);

    console.log("New ATM added:", newAtm);
    console.log("New franchisee added:", newFranchisee);
    return newFranchisee;
}

export const getAtms = async (): Promise<Atm[]> => {
  return atms;
};

export const getAtmById = async (id: string): Promise<Atm | undefined> => {
  return atms.find((a) => a.id === id);
};

export const getAtmsByFranchisee = async (franchiseeId: string): Promise<Atm[]> => {
    const franchisee = await getFranchiseeById(franchiseeId);
    if (!franchisee) return [];
    const franchiseeAtms = atms.filter(atm => franchisee.atmIds.includes(atm.id));
    return franchiseeAtms;
}
