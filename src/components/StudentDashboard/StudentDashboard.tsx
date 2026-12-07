
import StudentHeader from "./components/StudentHeader";
import AssignmentInfo from "./components/AssignmentInfo";
import AssignmentDocuments from "./components/AssignmentDocuments";
import AnswerDocuments from "./components/AnswerDocuments";
import TurnitinReports from "./components/TurnitinReports";
import SpecialNotes from "./components/SpecialNotes";
import PaymentSummary from "./components/PaymentSummary";
import PaymentHistory from "./components/PaymentHistory";

import { studentDashboardData } from "./data/studentDashboardData";

export default function StudentDashboard() {
  const data = studentDashboardData;

  return (
    <div className="min-h-screen bg-[#F6F7FA]">
      <StudentHeader />

      <main className="mx-auto max-w-[1440px] space-y-6 px-4 py-7 sm:px-6 lg:px-10">

        <AssignmentInfo
          assignmentId={data.assignmentId}
          status={data.assignmentStatus}
        />

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">

          <div className="space-y-5">
            <AssignmentDocuments files={data.assignmentFiles} />
            <SpecialNotes notes={data.specialNotes} />
          </div>

          <div className="space-y-5">
            <AnswerDocuments files={data.answerFiles} />
            <TurnitinReports files={data.turnitinFiles} />
          </div>

        </div>

        <PaymentSummary
          totalAmount={data.totalAmount}
          advancePaid={data.advancePaid}
          balancePayment={data.balancePayment}
          paymentStatus={data.paymentStatus}
        />

        <PaymentHistory payments={data.paymentHistory} />

      </main>
    </div>
  );
}
