import { useState } from "react";
import Header from "./components/Header";
import ProcessSelection from "./components/ProcessSelection";
import AuditInput from "./components/AuditInput";
import ImpactResults from "./components/ImpactResults";
import Footer from "./components/Footer";
import { useAuditLogic } from "./hooks/useAuditLogic";
import { motion, AnimatePresence } from "framer-motion";
import type { ProcessId } from "./lib/dssData";

export default function App() {
  const [activeProcessId, setActiveProcessId] = useState<ProcessId>("dyeing");
  const {
    dssData,
    dssError,
    auditInput,
    setAuditInput,
    applyBenchmark,
    runCalculation,
    results,
  } = useAuditLogic();
  const [showResults, setShowResults] = useState(false);

  const handleSelect = (id: ProcessId) => {
    setActiveProcessId(id);
    applyBenchmark(id, { zeroed: true });
    // Smooth scroll to AuditInput stage 2
    setTimeout(() => {
      document.getElementById("audit-input")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleCalculate = () => {
    runCalculation();
    setShowResults(true);
    // Smooth scroll to results
    setTimeout(() => {
      document.getElementById("impact-results")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body selection:bg-primary selection:text-primary-foreground">
      <Header />
      
      <main className="max-w-7xl mx-auto px-8 py-12 space-y-24">
        {dssError && (
          <div className="bg-destructive/10 border border-destructive/20 p-6 text-sm">
            Failed to load DSS data: {dssError}
          </div>
        )}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <ProcessSelection 
            activeProcessId={activeProcessId} 
            onSelect={handleSelect} 
          />
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, delay: 0.2 }}
        >
          {dssData && (
            <AuditInput 
              dssData={dssData}
              data={auditInput} 
              onChange={setAuditInput} 
              onCalculate={handleCalculate}
              activeProcessId={activeProcessId}
              onLoadBenchmark={() => applyBenchmark(activeProcessId)}
            />
          )}
        </motion.div>

        <AnimatePresence>
          {showResults && results && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <ImpactResults results={results} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
