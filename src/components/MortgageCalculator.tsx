import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const MortgageCalculator = () => {
  const [homePrice, setHomePrice] = useState(300000);
  const [downPayment, setDownPayment] = useState(60000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);

  useEffect(() => {
    calculatePayment();
  }, [homePrice, downPayment, interestRate, loanTerm]);

  const calculatePayment = () => {
    const principal = homePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    if (principal <= 0 || monthlyRate <= 0) {
      setMonthlyPayment(0);
      setTotalInterest(0);
      return;
    }

    const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) / 
                   (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    
    const totalPaid = payment * numberOfPayments;
    const interest = totalPaid - principal;

    setMonthlyPayment(payment);
    setTotalInterest(interest);
  };

  const downPaymentPercentage = ((downPayment / homePrice) * 100).toFixed(1);

  return (
    <motion.section 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-16 px-6 bg-first-secondary"
    >
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-text-primary mb-4">
            Mortgage Calculator
          </h2>
          <p className="text-xl text-text-light">
            Estimate your monthly payments and see what you can afford
          </p>
        </div>

        <Card className="border-0 bg-white">
          <CardContent className="p-8">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Input Section */}
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-text-light mb-2">
                    Home Price
                  </label>
                  <Input
                    type="number"
                    value={homePrice}
                    onChange={(e) => setHomePrice(Number(e.target.value))}
                    className="text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-light mb-2">
                    Down Payment (${downPayment.toLocaleString()} - {downPaymentPercentage}%)
                  </label>
                  <Input
                    type="range"
                    min="0"
                    max={homePrice * 0.3}
                    value={downPayment}
                    onChange={(e) => setDownPayment(Number(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-text-light mt-1">
                    <span>$0</span>
                    <span>${(homePrice * 0.3).toLocaleString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text-light mb-2">
                      Interest Rate (%)
                    </label>
                    <Input
                      type="number"
                      step="0.1"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-light mb-2">
                      Loan Term (years)
                    </label>
                    <select
                      value={loanTerm}
                      onChange={(e) => setLoanTerm(Number(e.target.value))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-first-primary focus:border-transparent"
                    >
                      <option value={15}>15 years</option>
                      <option value={20}>20 years</option>
                      <option value={25}>25 years</option>
                      <option value={30}>30 years</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Results Section */}
              <div className="space-y-6">
                <div className="bg-first-secondary p-6 rounded-lg">
                  <h3 className="text-lg font-bold text-text-primary mb-4">Payment Breakdown</h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-text-light">Monthly Payment:</span>
                      <span className="text-2xl font-bold text-first-primary">
                        ${monthlyPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                    
                    <div className="border-t pt-4 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-text-light">Loan Amount:</span>
                        <span className="font-medium">${(homePrice - downPayment).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-light">Total Interest:</span>
                        <span className="font-medium">${totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-light">Total Paid:</span>
                        <span className="font-medium">${(monthlyPayment * loanTerm * 12).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <Button className="bg-first-primary text-white hover:bg-first-primary/90 px-8 py-3">
                    Get Pre-Approved
                  </Button>
                  <p className="text-xs text-text-light mt-2">
                    *This is an estimate. Actual rates and payments may vary.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.section>
  );
};

export default MortgageCalculator;