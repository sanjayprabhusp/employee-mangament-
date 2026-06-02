import Header from "../components/Header";

export default function Payroll() {

  return (

    <div className="min-h-screen bg-gray-100">

      <Header />

      <div className="p-10">

        <h1 className="text-4xl font-bold mb-6">
          Payroll Management
        </h1>

        <div className="bg-white p-6 rounded-xl shadow-lg">

          <table className="w-full">

            <thead>
              <tr className="bg-gray-200">
                <th className="p-3">Employee</th>
                <th className="p-3">Salary</th>
                <th className="p-3">Month</th>
              </tr>
            </thead>

            <tbody>
              <tr className="text-center border-b">
                <td className="p-3">Sanjay</td>
                <td className="p-3">₹45,000</td>
                <td className="p-3">June</td>
              </tr>
            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}