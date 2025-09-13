import { useUser, UserButton, useSession } from "@clerk/clerk-react";
import axios from "axios";
import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import InfoCard from '../../components/Card/infoCard'
import { IoMdCard } from "react-icons/io";
import { addThousandsSeparator } from "../../utils/helper";
import { AwardIcon } from "lucide-react";
import { LuHandCoins, LuWalletMinimal } from "react-icons/lu";
import RecentTranctions from "../../components/Dashboard/RecentTranctions";
import moment from "moment";
import TransactionInfoCard from "../../components/Card/TransactionInfoCard";
import { useNavigate } from "react-router-dom";
import FinanceOverview from "../../components/Dashboard/FinanceOverview";
import ExpenseTransactions from "../../components/Dashboard/ExpenseTransactions";
import Last30DaysExpenses from "../../components/Dashboard/last30DaysExpenses";
import RecentIncomeWithChart from "../../components/Dashboard/RecentIncomeWithChart";
import RecentIncome from "../../components/Dashboard/RecentIncome";

const Dashboard = () => {
  const { isSignedIn, user } = useUser();
  const [dashboardData, setDashboardData] = useState(null)
  const [transactions, setTransactions] = useState([])


  const navigator = useNavigate()
  const { session } = useSession();
  useEffect(() => {
    if (isSignedIn && user && session) {
      const syncUser = async () => {
        try {
          const token = await session.getToken();

          await axios.post(
            "http://localhost:5000/api/user/sync",
            { clerkUserId: user.id },
            {
              headers: {
                token: token // ⚡ ส่งแบบชื่อ 'token'
              },
            }
          );

          console.log("User synced to backend");
        } catch (error) {
        }
      };

      syncUser();
    }
  }, [isSignedIn, user, session]);

  const fecthDashboardData = async () => {
    try {
      const token = await session.getToken();
      const res = await axios.get('http://localhost:5000/api/dashboard/get', {
        headers: {
          token: token
        }
      })
      setDashboardData(res.data)
      setTransactions(res.data.recentTransactions);

      console.log("facthDashboardData successfully");
    } catch (error) {
      console.log(error);

    }
  }

  useEffect(() => {
    fecthDashboardData()

    return () => { }
  }, [])


  return (
    <>
      <DashboardLayout activeMenu={"Dashboard"}>
        <div className="my-5 mx-auto">
          {/* show cread info expense */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 ">
            <InfoCard
              icon={<IoMdCard />}
              label={'Total Balance'}
              value={addThousandsSeparator(dashboardData?.totalBalance || 0)}
              color={'bg-primary'}
            />
            <InfoCard
              icon={<LuWalletMinimal />}
              label={'Total Income'}
              value={addThousandsSeparator(dashboardData?.totalIncome || 0)}
              color={'bg-orange-500'}
            />
            <InfoCard
              icon={<LuHandCoins />}
              label={'Total Expense'}
              value={addThousandsSeparator(dashboardData?.totalExpense || 0)}
              color={'bg-red-500'}
            />
          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <RecentTranctions
              transactions={transactions}
              onSeeMore={() => navigator('/expense')}
            />

            <FinanceOverview
              totalBalance={dashboardData?.totalBalance || 0}
              totalIncome={dashboardData?.totalIncome || 0}
              totalExpense={dashboardData?.totalExpense || 0}
            />
             
             
            <ExpenseTransactions
              transactions={dashboardData?.last30DaysExpenseTransactions?.transactions || []}
              onSeeMore={() => navigator('/expense')}

            />

            <Last30DaysExpenses
              data={dashboardData?.last30DaysExpenseTransactions?.transactions || []}

            />

            <RecentIncomeWithChart
              data={dashboardData?.last60DaysIncome?.transactions?.slice(0, 4) || []}
              totalIncome={dashboardData?.totalIncome || 0}
            />
            <RecentIncome
              transactions={dashboardData?.last60DaysIncome?.transactions || []}
              onSeeMore={() => navigator('/income')}
            />
          </div>



        </div>
      </DashboardLayout>
    </>
  );
};

export default Dashboard;
