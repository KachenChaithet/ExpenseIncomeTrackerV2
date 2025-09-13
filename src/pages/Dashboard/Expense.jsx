import { useSession } from "@clerk/clerk-react";
import DashboardLayout from "../../components/layouts/DashboardLayout"
import { useEffect, useState } from "react";
import { API_PATHS } from "../../utils/apiPaths";
import toast from "react-hot-toast";
import ExpenseOverview from "../../Expense/ExpenseOverview";
import { axiosInstance } from "../../utils/axiosinstance";
import Modal from "../../components/Modal";
import AddExpenseForm from "../../Expense/AddExpenseForm";
import ExpenseList from "../../Expense/ExpenseList";
import DeleteAlert from "../../components/DeleteAlert";
import { AwardIcon, WindIcon } from "lucide-react";

const Expense = () => {
  const [expenseData, setExpenseData] = useState([])
  const [loading, setLoading] = useState(false)
  const [openAddExpenseModal, setOpenAddExpenseModal] = useState(false)
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  })
  const { session } = useSession();

  // Get All Expense Details
  const fetchExpenseDetails = async () => {
    if (loading) return

    setLoading(true)
    try {
      const token = await session.getToken();



      const response = await axiosInstance.get(`${API_PATHS.EXPENSE.GET_EXPENSE}`, {
        headers: {
          token: token // ⚡ ส่งแบบชื่อ 'token'
        },
      })

      if (response.data) {

        setExpenseData(response.data)
      }

    } catch (error) {
      console.log(error);

    } finally {
      setLoading(false)
    }
  }

  // Handle Add Expense
  const handleAddExpense = async (expense) => {
    const token = await session.getToken();
    const { icon, category, amount, date } = expense
    const payload = {
      icon,
      category,
      amount,
      date
    }

    if (!category.trim()) {
      toast.error('category is require.')
      return
    }
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error('Amoutn should be a valid number greater than 0.')
      return
    }
    if (!date) {
      toast.error('Date is not required.')
      return
    }

    setLoading(true)
    try {
      await axiosInstance.post(`${API_PATHS.EXPENSE.ADD_EXPENSE}`, payload, {
        headers: {
          token: token // ⚡ ส่งแบบชื่อ 'token'
        },
      })
      setOpenAddExpenseModal(false)
      toast.success('Expense added successfully.')
      fetchExpenseDetails()

    } catch (error) {
      toast.error(error.message)    // แค่ข้อความ error
    } finally {
      setLoading(false)
    }
  }

  // Handle Delete Expense
  const handleDeleteExpense = async (id) => {
    const token = await session.getToken();



    if (!id) {
      toast.error('not have id')
      return
    }
    setLoading(true)
    try {
      await axiosInstance.delete(`${API_PATHS.EXPENSE.DELETE_EXPENSE}/${id}`, {
        headers: {
          token: token // ⚡ ส่งแบบชื่อ 'token'
        },
      })

      setOpenDeleteAlert({ show: false, data: null })
      toast.success("Expense detais deleted successfully")
      fetchExpenseDetails()
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }


  }

  // Handle Download Expense
  const handleDownloadExpense = async () => {
    const token = await session.getToken();

    try {
      const response = await axiosInstance.get(
        `${API_PATHS.EXPENSE.DOWNLOAD_EXPENSE}`,
        {
          headers: {
            token: token // ⚡ ส่งแบบชื่อ 'token'
          },
          responseType: 'blob' // ✅ ต้องอยู่ใน config เดียวกัน
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'expense_details_All.xlsx');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link); // ✅ ใช้ link ไม่ใช่ like
      window.URL.revokeObjectURL(url);

    } catch (error) {
      toast.error(error.message);
    }
  };


  useEffect(() => {
    fetchExpenseDetails()

    return () => { }
  }, [])
  return (
    <DashboardLayout activeMenu={"Expense"}>
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 gap-6">
          <div className="">
            <ExpenseOverview
              transactions={expenseData}
              onExpenseIncome={() => setOpenAddExpenseModal(true)}
            />
          </div>
        </div>
        <ExpenseList
          transactions={expenseData}
          onDelete={(id) => {
            setOpenDeleteAlert({
              show: true,
              data: id
            })
          }}
          onDownload={handleDownloadExpense}
        />
        <Modal isOpen={openAddExpenseModal}
          onClose={() => setOpenAddExpenseModal(false)}
          title={'Add Expense'}
        >
          <AddExpenseForm
            onAddExpense={handleAddExpense}
          />
        </Modal>
        <Modal
          isOpen={openDeleteAlert.show}
          onClose={() => setOpenDeleteAlert({
            show: false,
            data: null
          })}
          title={'Delete Incom'}
        >
          <DeleteAlert
            content={"Are you sure you want to delete this expense detail?"}
            onDelete={() => handleDeleteExpense(openDeleteAlert.data)}

          />

        </Modal>
      </div>
    </DashboardLayout>
  )
}
export default Expense