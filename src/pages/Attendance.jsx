import Header from "../components/Header";

export default function Attendance() {

  return (

    <div className="min-h-screen bg-gray-100">

      <Header />

      <div className="p-10">

        <h1 className="text-4xl font-bold mb-6">
          Attendance Management
        </h1>

        <div className="bg-white p-6 rounded-xl shadow-lg">

          <table className="w-full">

            <thead>
              <tr className="bg-gray-200">
                <th className="p-3">Employee</th>
                <th className="p-3">Date</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>

            <tbody>
              <tr className="text-center border-b">
                <td className="p-3">Sanjay</td>
                <td className="p-3">01-06-2026</td>
                <td className="p-3 text-green-600">Present</td>
              </tr>
            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}