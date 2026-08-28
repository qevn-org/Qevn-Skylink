import type { Metadata } from 'next';
import './globals.css';
import { SimulationProvider } from '@/lib/simulationStore';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { RAGSourceDrawer } from '@/components/layout/RAGSourceDrawer';
import { AskAIDrawer } from '@/components/layout/AskAIDrawer';
import { HumanApprovalModal } from '@/components/incident/HumanApprovalModal';

export const metadata: Metadata = {
  title: 'Skylink Intelligence — Infrastructure Operations',
  description:
    'Real-time infrastructure intelligence, deterministic incident orchestration, and engineering knowledge retrieval powered by QEVN AI on Skylink telemetry.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#F5F7F9] text-[#17212B] min-h-screen antialiased flex selection:bg-[#EDF4F8] selection:text-[#356B8C]">
        <SimulationProvider>
          {/* Persistent Left Sidebar */}
          <Sidebar />

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
            {/* Top Workspace Header */}
            <Header />

            {/* Page Content Container */}
            <main className="flex-1 p-6 max-w-7xl w-full mx-auto space-y-6">
              {children}
            </main>
          </div>

          {/* Global Drawers & Modals */}
          <RAGSourceDrawer />
          <AskAIDrawer />
          <HumanApprovalModal />
        </SimulationProvider>
      </body>
    </html>
  );
}
