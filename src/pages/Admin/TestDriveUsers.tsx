import { useAppDispatch, useAppSelector } from "../../store/hook";
import { removeUser } from "../../store/testDriveSlice";
import { HiOutlineTrash, } from "react-icons/hi";

function TestDriveUsers() {
  const users = useAppSelector((s) => s.testDrive.users);
  const dispatch = useAppDispatch();

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-800">
            Test-drayv arizalari
          </h2>
        </div>
        
      </div>

      {users.length === 0 ? (
        <div className="bg-white rounded-2xl border border border-slate-500 p-12 text-center">
          <p className="text-slate-500 text-sm">
            Hali ariza yo‘q. Bosh sahifadagi test-drayv formasini to‘ldiring.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-500 uppercase text-xs tracking-wider">
                  <th className="px-5 py-3 font-medium">Ism</th>
                  <th className="px-5 py-3 font-medium">Telefon</th>
                  <th className="px-5 py-3 font-medium">Model</th>
                  <th className="px-5 py-3 font-medium">Izoh</th>
                  <th className="px-5 py-3 font-medium w-16" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/80">
                    <td className="px-5 py-4 font-medium text-slate-800">
                      {user.name}
                    </td>
                    <td className="px-5 py-4 text-slate-600">{user.phone}</td>
                    <td className="px-5 py-4 text-slate-600">{user.model}</td>
                    <td className="px-5 py-4 text-slate-500 max-w-xs truncate">
                      {user.comment || "—"}
                    </td>
                    <td className="px-5 py-4">
                      <button
                        type="button"
                        onClick={() => dispatch(removeUser(user.id))}
                        className="p-2 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors"
                        title="O‘chirish"
                      >
                        <HiOutlineTrash className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default TestDriveUsers;
