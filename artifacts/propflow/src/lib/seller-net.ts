export type SellerNetValues = {
  salePrice: string;
  loanPayoff: string;
  compensationRate: string;
  sellerConcessions: string;
  preparationCosts: string;
  closingCosts: string;
  otherPayoffs: string;
};

function amount(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

export function calculateSellerNet(values: SellerNetValues) {
  const salePrice = amount(values.salePrice);
  const compensationRate = Math.min(amount(values.compensationRate), 100);
  const compensation = salePrice * (compensationRate / 100);
  const deductions =
    amount(values.loanPayoff) +
    compensation +
    amount(values.sellerConcessions) +
    amount(values.preparationCosts) +
    amount(values.closingCosts) +
    amount(values.otherPayoffs);

  return {
    salePrice,
    compensation,
    deductions,
    estimatedNet: salePrice - deductions
  };
}
