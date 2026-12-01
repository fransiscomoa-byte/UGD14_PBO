class CreditCardPayment {
  constructor(amount) {
    this.method = "Credit Card";
    this.amount = amount;
    this.fee = Math.round(amount * 0.02);
  }
}

class EWalletPayment {
  constructor(amount) {
    this.method = "E-Wallet";
    this.amount = amount;
    this.fee = 1500;
  }
}

class PaymentFactory {
  static createPayment(type, amount) {
    if (typeof amount !== "number" || Number.isNaN(amount) || amount <= 0) {
      throw new Error("Invalid amount!");
    }
    if (amount > 5000000) {
      throw new Error("Amount exceeds limit!");
    }

    const normalizedType = String(type).toLowerCase();
    if (normalizedType === "card") {
      return new CreditCardPayment(amount);
    }
    if (normalizedType === "ewallet") {
      return new EWalletPayment(amount);
    }

    throw new Error("Unknown payment type!");
  }
}

class PaymentGateway {
  constructor() {
    if (PaymentGateway.instance) {
      return PaymentGateway.instance;
    }
    this.transactions = [];
    PaymentGateway.instance = this;
  }

  process(payment) {
    const idNumber = String(this.transactions.length + 1).padStart(3, "0");
    const trxId = `TRX-${idNumber}`;
    const total = payment.amount + payment.fee;

    const record = {
      id: trxId,
      method: payment.method,
      amount: payment.amount,
      fee: payment.fee,
      total: total,
    };

    this.transactions.push(record);
    console.log(
      `${trxId} | ${payment.method} | Rp${payment.amount} + fee Rp${payment.fee} = Rp${total}`
    );
  }

  report() {
    const totalFee = this.transactions.reduce((sum, trx) => sum + trx.fee, 0);
    console.log(`Jumlah transaksi: ${this.transactions.length}`);
    console.log(`Pendapatan fee: Rp${totalFee}`);
  }
}

const g1 = new PaymentGateway();
const g2 = new PaymentGateway();
console.log("Gateway sama:", g1 === g2);

g1.process(PaymentFactory.createPayment("card", 150000));
g2.process(PaymentFactory.createPayment("ewallet", 50000));
g1.process(PaymentFactory.createPayment("card", 200000));

const invalidCases = [
  ["cash", 1000],
  ["ewallet", -500],
  ["card", 9000000],
];

for (const [type, amount] of invalidCases) {
  try {
    PaymentFactory.createPayment(type, amount);
  } catch (err) {
    console.log(`Error: ${err.message}`);
  }
}

g2.report();