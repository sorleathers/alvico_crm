import { IntegrationFlow } from "@/components/integration-flow"
import { DataFlowDiagram } from "@/components/data-flow-diagram"
import { RealTimeExamples } from "@/components/real-time-examples"
import { ImplementationChecklist } from "@/components/implementation-checklist"

export default function HowItWorksPage() {
  return (
    <div className="p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">How ALVI CO CRM Works</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover how our comprehensive CRM platform integrates with your business to provide real-time insights and
          automated workflows.
        </p>
      </div>

      <IntegrationFlow />
      <DataFlowDiagram />
      <RealTimeExamples />
      <ImplementationChecklist />
    </div>
  )
}
