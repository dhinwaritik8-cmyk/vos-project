import Sidebar from "@/components/layout/sidebar";
import DashboardHeader from "@/components/layout/DashboardHeader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (

    <div className="min-h-screen bg-slate-100">


      {/* Desktop Sidebar */}

      <div className="hidden lg:block">
        <Sidebar />
      </div>




      {/* Main */}

      <div className="lg:pl-72">


        <DashboardHeader />


        <main className="p-4 md:p-6 lg:p-8">

          {children}

        </main>


      </div>


    </div>

  );

}