export type PropertySignal = {
  id: string;
  address: string;
  county: string;
  signalType: "foreclosure" | "tax_delinquent" | "code_violation";
  estimatedEquity: number;
  eventDate: string | null;
  status: "new" | "researching" | "qualified" | "archived";
};

export function getSampleListings(): PropertySignal[] {
  return [
    {
      id: "HFA-1042",
      address: "4615 Pergola Place",
      county: "Harris",
      signalType: "foreclosure",
      estimatedEquity: 82000,
      eventDate: "2026-07-07",
      status: "new"
    },
    {
      id: "HFA-1188",
      address: "12714 Rio Bravo Street",
      county: "Fort Bend",
      signalType: "tax_delinquent",
      estimatedEquity: 54000,
      eventDate: "2026-08-04",
      status: "researching"
    },
    {
      id: "HFA-1221",
      address: "8031 Knox Street",
      county: "Harris",
      signalType: "code_violation",
      estimatedEquity: 39000,
      eventDate: null,
      status: "qualified"
    }
  ];
}
