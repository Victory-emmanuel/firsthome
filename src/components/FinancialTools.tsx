import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const FinancialTools = () => {
  const [mortgageData, setMortgageData] = useState({
    homePrice: '',
    downPayment: '',
    interestRate: '',
    monthlyPayment: 0
  });

  const [affordabilityData, setAffordabilityData] = useState({
    monthlyIncome: '',
    monthlyDebts: '',
    recommendedBudget: 0
  });

  const calculateMortgage = () => {
    const principal = parseFloat(mortgageData.homePrice) - parseFloat(mortgageData.downPayment);
    const monthlyRate = parseFloat(mortgageData.interestRate) / 100 / 12;
    const numPayments = 30 * 12; // 30 years

    if (principal > 0 && monthlyRate > 0) {
      const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
        (Math.pow(1 + monthlyRate, numPayments) - 1);
      
      setMortgageData(prev => ({ ...prev, monthlyPayment: Math.round(monthlyPayment) }));
    }
  };

  const calculateAffordability = () => {
    const income = parseFloat(affordabilityData.monthlyIncome);
    const debts = parseFloat(affordabilityData.monthlyDebts);
    
    if (income > 0) {
      // Using 28% rule for housing expenses
      const maxHousingPayment = income * 0.28;
      const availableForHousing = maxHousingPayment - debts;
      
      // Estimate home price assuming 20% down, 7% interest, 30 years
      const monthlyRate = 0.07 / 12;
      const numPayments = 30 * 12;
      const maxLoanAmount = availableForHousing * (Math.pow(1 + monthlyRate, numPayments) - 1) / 
        (monthlyRate * Math.pow(1 + monthlyRate, numPayments));
      
      const recommendedBudget = maxLoanAmount / 0.8; // Add back 20% down payment
      
      setAffordabilityData(prev => ({ ...prev, recommendedBudget: Math.round(recommendedBudget) }));
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="py-20 px-6 bg-first-primary/20"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary mb-4">
            Plan Your Finances with Confidence
          </h2>
          <p className="text-xl text-text-light">
            Use our tools to understand what you can afford and plan your budget
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Mortgage Calculator */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-text-primary mb-6">Mortgage Calculator</h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="homePrice" className="text-text-primary">Home Price ($)</Label>
                <Input
                  id="homePrice"
                  type="number"
                  value={mortgageData.homePrice}
                  onChange={(e) => setMortgageData(prev => ({ ...prev, homePrice: e.target.value }))}
                  placeholder="500,000"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="downPayment" className="text-text-primary">Down Payment ($)</Label>
                <Input
                  id="downPayment"
                  type="number"
                  value={mortgageData.downPayment}
                  onChange={(e) => setMortgageData(prev => ({ ...prev, downPayment: e.target.value }))}
                  placeholder="100,000"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="interestRate" className="text-text-primary">Interest Rate (%)</Label>
                <Input
                  id="interestRate"
                  type="number"
                  step="0.1"
                  value={mortgageData.interestRate}
                  onChange={(e) => setMortgageData(prev => ({ ...prev, interestRate: e.target.value }))}
                  placeholder="7.0"
                  className="mt-1"
                />
              </div>
              
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  onClick={calculateMortgage}
                  className="w-full bg-first-primary text-white hover:bg-first-primary/90"
                >
                  Calculate Payment
                </Button>
              </motion.div>
              
              {mortgageData.monthlyPayment > 0 && (
                <div className="mt-6 p-4 bg-first-accent/20 rounded-lg">
                  <p className="text-lg font-semibold text-text-primary">
                    Estimated Monthly Payment: ${mortgageData.monthlyPayment.toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Affordability Calculator */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-text-primary mb-6">Affordability Calculator</h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="monthlyIncome" className="text-text-primary">Monthly Income ($)</Label>
                <Input
                  id="monthlyIncome"
                  type="number"
                  value={affordabilityData.monthlyIncome}
                  onChange={(e) => setAffordabilityData(prev => ({ ...prev, monthlyIncome: e.target.value }))}
                  placeholder="8,000"
                  className="mt-1"
                />
              </div>
              
              <div>
                <Label htmlFor="monthlyDebts" className="text-text-primary">Monthly Debts ($)</Label>
                <Input
                  id="monthlyDebts"
                  type="number"
                  value={affordabilityData.monthlyDebts}
                  onChange={(e) => setAffordabilityData(prev => ({ ...prev, monthlyDebts: e.target.value }))}
                  placeholder="500"
                  className="mt-1"
                />
              </div>
              
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  onClick={calculateAffordability}
                  className="w-full bg-first-accent text-text-primary hover:bg-first-accent/90"
                >
                  Calculate Budget
                </Button>
              </motion.div>
              
              {affordabilityData.recommendedBudget > 0 && (
                <div className="mt-6 p-4 bg-first-primary/20 rounded-lg">
                  <p className="text-lg font-semibold text-text-primary">
                    Recommended Home Budget: ${affordabilityData.recommendedBudget.toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default FinancialTools;